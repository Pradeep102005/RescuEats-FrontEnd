import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";

const BASE_URL = "http://localhost:3000";

const MOCK_ORDERS = [
  {
    id: "ORD-1042",
    item: "Chocolate Croissants Box",
    customer: "Ravi S.",
    amount: "₹199",
    status: "confirmed",
    time: "2 min ago",
  },
  {
    id: "ORD-1041",
    item: "Mixed Veg Thali (x3)",
    customer: "Priya K.",
    amount: "₹450",
    status: "picked",
    time: "25 min ago",
  },
  {
    id: "ORD-1040",
    item: "Paneer Wrap Combo",
    customer: "Amit J.",
    amount: "₹280",
    status: "pending",
    time: "1 hr ago",
  },
  {
    id: "ORD-1039",
    item: "Fresh Fruit Salad Bowl",
    customer: "Sneha M.",
    amount: "₹150",
    status: "confirmed",
    time: "3 hrs ago",
  },
];

const getStatusClass = (status) => {
  switch (status) {
    case "confirmed":
      return "sp-status-confirmed";
    case "pending":
      return "sp-status-pending";
    case "picked":
      return "sp-status-picked";
    default:
      return "";
  }
};

const getStatusLabel = (status) => {
  switch (status) {
    case "confirmed":
      return "Confirmed";
    case "pending":
      return "Pending";
    case "picked":
      return "Picked Up";
    default:
      return status;
  }
};

const DashboardHome = () => {
  const user = useSelector((state) => state.user);
  const [activeListingsCount, setActiveListingsCount] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/vendor/my-listings`, {
          withCredentials: true,
        });
        const listings = res.data.data || [];
        const activeListings = listings.filter(
          (item) => item.status === "active" && item.quantityAvailable > 0
        );
        setActiveListingsCount(activeListings.length);
      } catch (err) {
        console.error("Failed to fetch dashboard listings count:", err);
      }
    };
    fetchStats();
  }, []);

  const stats = [
    {
      id: "earnings",
      icon: "💰",
      label: "Total Earnings",
      value: "₹24,500",
      change: "+12.5%",
      changeType: "up",
      bgColor: "rgba(245, 158, 11, 0.08)",
    },
    {
      id: "sales",
      icon: "📦",
      label: "Total Sales",
      value: "142",
      change: "+8.2%",
      changeType: "up",
      bgColor: "rgba(34, 197, 94, 0.08)",
    },
    {
      id: "listings",
      icon: "🔥",
      label: "Active Listings",
      value: activeListingsCount.toString(),
      change: "Live data",
      changeType: "up",
      bgColor: "rgba(249, 115, 22, 0.08)",
    },
    {
      id: "rating",
      icon: "⭐",
      label: "Avg Rating",
      value: "4.6",
      change: "+0.3",
      changeType: "up",
      bgColor: "rgba(251, 191, 36, 0.08)",
    },
  ];

  // Get current hour for greeting
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="sp-dashboard-header">
        <h1>
          {greeting},{" "}
          <span className="gradient-text-food">
            {user?.name?.split(" ")[0] || "Chef"}
          </span>{" "}
          👋
        </h1>
        <p>Here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="sp-stats-grid">
        {stats.map((stat, index) => (
          <div
            key={stat.id}
            className="sp-stat-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className="sp-stat-icon"
              style={{ background: stat.bgColor }}
            >
              {stat.icon}
            </div>
            <div className="sp-stat-label">{stat.label}</div>
            <div className="sp-stat-value">{stat.value}</div>
            <div
              className={`sp-stat-change ${
                stat.changeType === "up"
                  ? "sp-stat-change-up"
                  : "sp-stat-change-down"
              }`}
            >
              {stat.changeType === "up" ? "↑" : "↓"} {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart + Quick Actions */}
      <div className="sp-dashboard-grid">
        {/* Revenue Chart Placeholder */}
        <div className="sp-section-card">
          <div className="sp-section-title">
            <span>📈</span> Revenue Overview
          </div>
          <div className="sp-chart-placeholder">
            <div className="sp-chart-placeholder-icon">📊</div>
            <div className="sp-chart-placeholder-text">
              Revenue chart coming soon
            </div>
            <div
              className="sp-chart-placeholder-text"
              style={{ fontSize: "0.72rem", opacity: 0.6 }}
            >
              Backend analytics API will power this
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="sp-section-card">
          <div className="sp-section-title">
            <span>⚡</span> Quick Actions
          </div>
          <div className="sp-quick-actions">
            <Link
              to="/vendor/dashboard/add-listing"
              className="sp-quick-action"
            >
              <span className="sp-quick-action-icon">➕</span>
              Add New Listing
            </Link>
            <Link
              to="/vendor/dashboard/my-listings"
              className="sp-quick-action"
            >
              <span className="sp-quick-action-icon">📋</span>
              View My Listings
            </Link>
            <button className="sp-quick-action" disabled style={{ opacity: 0.5, cursor: "not-allowed" }}>
              <span className="sp-quick-action-icon">💸</span>
              Payout History (Soon)
            </button>
            <button className="sp-quick-action" disabled style={{ opacity: 0.5, cursor: "not-allowed" }}>
              <span className="sp-quick-action-icon">📢</span>
              Promotions (Soon)
            </button>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="sp-section-card">
        <div className="sp-section-title">
          <span>🧾</span> Recent Orders
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="sp-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Item</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600, color: "var(--sp-amber-light)" }}>
                    {order.id}
                  </td>
                  <td style={{ color: "var(--sp-text-primary)" }}>
                    {order.item}
                  </td>
                  <td>{order.customer}</td>
                  <td style={{ fontWeight: 600 }}>{order.amount}</td>
                  <td>
                    <span
                      className={`sp-status-badge ${getStatusClass(order.status)}`}
                    >
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td>{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
