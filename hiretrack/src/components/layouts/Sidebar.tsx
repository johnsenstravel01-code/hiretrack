
import { useState } from "react";
import "./Sidebar.css";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">H</div>

        {!collapsed && (
          <h2>HireTrack</h2>
        )}

        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? "»" : "«"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        <div className="nav-section">
          {!collapsed && (
            <p className="nav-label">WORKSPACE</p>
          )}

          <div className="sidebar-link active">
            <span className="nav-icon">▦</span>
            {!collapsed && <span>Dashboard</span>}
          </div>

          <div className="sidebar-link">
            <span className="nav-icon">▤</span>
            {!collapsed && <span>Applications</span>}
          </div>

          <div className="sidebar-link">
            <span className="nav-icon">▥</span>
            {!collapsed && <span>Analytics</span>}
          </div>
        </div>

        <div className="nav-section">
          {!collapsed && (
            <p className="nav-label">PREFERENCES</p>
          )}

          <div className="sidebar-link">
            <span className="nav-icon">⚙</span>
            {!collapsed && <span>Settings</span>}
          </div>
        </div>

      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="user-avatar">J</div>

        {!collapsed && (
          <div className="user-info">
            <h4>My Account</h4>
            <p>Free Plan</p>
          </div>
        )}
      </div>
    </aside>
  );
}
