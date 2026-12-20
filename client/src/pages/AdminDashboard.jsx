import { useState } from "react";
import { AlertCircle, CheckCircle2, Clock3, TicketCheck, XCircle } from "lucide-react";
import StatCard from "../components/StatCard";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import { useComplaints } from "../context/ComplaintContext";

const agents = ["Aarav Mehta", "Zara Khan", "Rohan Patel"];
const statuses = ["Pending", "In Progress", "Resolved", "Closed"];

export default function AdminDashboard() {
  const { complaints, updateComplaint } = useComplaints();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const filtered = complaints.filter((item) => `${item.id} ${item.title} ${item.assignedAgent}`.toLowerCase().includes(search.toLowerCase()) && (statusFilter === "All" || item.status === statusFilter));
  const count = (status) => complaints.filter((item) => item.status === status).length;

  return (
    <div className="page-stack">
      <div className="page-heading-row"><div><span className="page-kicker">ADMIN WORKSPACE</span><h1>Complaint administration</h1><p>Manage assignments, priorities, and resolution progress.</p></div></div>
      <section className="stats-grid five-stats">
        <StatCard label="Total" value={complaints.length} icon={TicketCheck} tone="indigo" />
        <StatCard label="Pending" value={count("Pending")} icon={Clock3} tone="amber" />
        <StatCard label="In progress" value={count("In Progress")} icon={AlertCircle} tone="blue" />
        <StatCard label="Resolved" value={count("Resolved")} icon={CheckCircle2} tone="green" />
        <StatCard label="Closed" value={count("Closed")} icon={XCircle} tone="gray" />
      </section>
      <section className="content-card">
        <div className="toolbar"><SearchBar value={search} onChange={setSearch} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter complaint status"><option>All</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></div>
        {filtered.length ? <div className="table-wrap admin-table"><table><thead><tr><th>Complaint</th><th>Customer</th><th>Priority</th><th>Status</th><th>Assigned agent</th><th>Update</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td><span className="table-id">{item.id}</span><strong className="block-title">{item.title}</strong></td><td>Priya Shah</td><td><span className={`priority-dot priority-${item.priority.toLowerCase()}`}>{item.priority}</span></td><td><StatusBadge status={item.status} /></td><td><select className="table-select" value={item.assignedAgent} onChange={(event) => updateComplaint(item.id, { assignedAgent: event.target.value })}><option>Unassigned</option>{agents.map((agent) => <option key={agent}>{agent}</option>)}</select></td><td><select className="table-select" value={item.status} onChange={(event) => updateComplaint(item.id, { status: event.target.value })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div> : <EmptyState />}
      </section>
      <section className="content-card"><div className="card-heading-row"><div><h2>Recent activity</h2><p>Latest updates across the support workspace</p></div></div><div className="activity-list">{complaints.slice(0, 4).map((item) => <div key={item.id}><span className="activity-dot" /><p><strong>{item.id}</strong> changed to <b>{item.status}</b><small>{item.assignedAgent}</small></p></div>)}</div></section>
    </div>
  );
}
