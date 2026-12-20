import { LayoutDashboard, PlusCircle, ListChecks, ShieldCheck, Headphones, X, MessageSquareText } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const linksByRole = {
  customer: [
    { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { to: "/create-complaint", label: "New complaint", icon: PlusCircle },
    { to: "/my-complaints", label: "My complaints", icon: ListChecks },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Admin overview", icon: ShieldCheck },
    { to: "/my-complaints", label: "Complaints", icon: ListChecks },
  ],
  agent: [
    { to: "/agent/dashboard", label: "My workspace", icon: Headphones },
    { to: "/my-complaints", label: "Assigned complaints", icon: ListChecks },
  ],
};

export default function Sidebar({ role, open, onClose }) {
  const links = linksByRole[role] || linksByRole.customer;
  return (
    <>
      {open && <button className="sidebar-overlay" type="button" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <Link className="brand" to="/" onClick={onClose}>
            <span className="brand-mark"><MessageSquareText size={20} /></span>
            <span>quickfix</span>
          </Link>
          <button className="sidebar-close" type="button" onClick={onClose} aria-label="Close navigation"><X size={20} /></button>
        </div>
        <nav className="sidebar-nav" aria-label={`${role} navigation`}>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-profile">
          <span className="avatar">{role === "admin" ? "AK" : role === "agent" ? "ZM" : "PS"}</span>
          <div><strong>{role === "admin" ? "Admin User" : role === "agent" ? "Zara Khan" : "Priya Shah"}</strong><small>{role[0].toUpperCase() + role.slice(1)} account</small></div>
        </div>
      </aside>
    </>
  );
}
