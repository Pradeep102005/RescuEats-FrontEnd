import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { removeUser } from "../utils/userSlice";

const BASE_URL = "http://localhost:3000";

const NAV_ITEMS = [
  {
    to: "/vendor/dashboard",
    icon: "📊",
    label: "Dashboard",
    end: true, // exact match only
  },
  {
    to: "/vendor/dashboard/add-listing",
    icon: "➕",
    label: "Add Listing",
  },
  {
    to: "/vendor/dashboard/my-listings",
    icon: "📋",
    label: "My Listings",
  },
];

const SETTINGS_ITEMS = [
  {
    to: "/vendor/dashboard/settings",
    icon: "⚙️",
    label: "Settings",
  },
];

const VendorDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${BASE_URL}/logout`, {}, { withCredentials: true });
    } catch (err) {
      console.error("Logout request failed:", err);
    } finally {
      dispatch(removeUser());
      navigate("/login");
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  const renderNavLink = (item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.end}
      onClick={closeSidebar}
      className={({ isActive }) =>
        `sp-sidebar-link ${isActive ? "sp-sidebar-link-active" : ""}`
      }
    >
      <span className="sp-sidebar-icon">{item.icon}</span>
      {item.label}
    </NavLink>
  );

  return (
    <div className="sp-dashboard">
      {/* Mobile hamburger toggle */}
      <button
        className="sp-sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? "✕" : "☰"}
      </button>

      {/* Mobile overlay */}
      <div
        className={`sp-sidebar-overlay ${sidebarOpen ? "sp-sidebar-overlay-visible" : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside className={`sp-sidebar ${sidebarOpen ? "sp-sidebar-open" : ""}`}>
        {/* Brand */}
        <div className="sp-sidebar-brand">
          <h1 className="gradient-text-food">Surplass</h1>
          <p>Vendor Dashboard</p>
        </div>

        {/* Main Nav */}
        <div className="sp-sidebar-section">
          <div className="sp-sidebar-section-label">Menu</div>
          {NAV_ITEMS.map(renderNavLink)}
        </div>

        {/* Settings */}
        <div className="sp-sidebar-section">
          <div className="sp-sidebar-section-label">General</div>
          {SETTINGS_ITEMS.map(renderNavLink)}
          <button
            onClick={handleLogout}
            className="sp-sidebar-link"
            style={{ color: "#fb7185", width: "100%", textAlign: "left" }}
          >
            <span className="sp-sidebar-icon">🚪</span>
            Logout
          </button>
        </div>

        {/* Footer — User Info */}
        <div className="sp-sidebar-footer">
          <div className="sp-sidebar-user">
            <div className="sp-sidebar-avatar">
              {user?.name?.charAt(0).toUpperCase() || "V"}
            </div>
            <div className="sp-sidebar-user-info">
              <div className="sp-sidebar-user-name">
                {user?.name || "Vendor"}
              </div>
              <div className="sp-sidebar-user-role">Vendor Partner</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="sp-dashboard-main">
        <Outlet />
      </main>
    </div>
  );
};

export default VendorDashboard;
