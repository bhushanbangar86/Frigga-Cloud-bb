import { useState } from "react";
import { Menu, Bell, ChevronDown } from "lucide-react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ role, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="dashboard-shell">
      <Sidebar role={role} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <button className="mobile-menu-button dashboard-menu" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <Menu size={21} />
          </button>
          <div className="topbar-search"><span>Workspace</span></div>
          <div className="topbar-actions">
            <button type="button" className="icon-button" aria-label="Notifications"><Bell size={18} /><span className="notification-dot" /></button>
            <button type="button" className="profile-button"><span className="avatar small">{role === "admin" ? "AK" : role === "agent" ? "ZM" : "PS"}</span><ChevronDown size={15} /></button>
          </div>
        </header>
        <main className="dashboard-content">{children || <Outlet />}</main>
      </div>
    </div>
  );
}
