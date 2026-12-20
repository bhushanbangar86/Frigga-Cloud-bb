import { AlertCircle, CheckCircle2, Clock3, Plus, TicketCheck } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SearchBar from "../components/SearchBar";
import EmptyState from "../components/EmptyState";
import { useComplaints } from "../context/ComplaintContext";
import { useState } from "react";

export default function CustomerDashboard() {
  const { complaints } = useComplaints();
  const [search, setSearch] = useState("");
  const filtered = complaints.filter((item) => `${item.id} ${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase()));
  const count = (status) => complaints.filter((item) => item.status === status).length;

  return (
    <div className="page-stack">
      <div className="page-heading-row">
        <div><span className="page-kicker">CUSTOMER WORKSPACE</span><h1>Good morning, Priya</h1><p>Here is a quick overview of your support requests.</p></div>
        <Link className="button button-primary" to="/create-complaint"><Plus size={17} /> New complaint</Link>
      </div>
      <section className="stats-grid">
        <StatCard label="Total complaints" value={complaints.length} icon={TicketCheck} tone="indigo" detail="All time" />
        <StatCard label="Pending" value={count("Pending")} icon={Clock3} tone="amber" detail="Awaiting review" />
        <StatCard label="In progress" value={count("In Progress")} icon={AlertCircle} tone="blue" detail="Being resolved" />
        <StatCard label="Resolved" value={count("Resolved")} icon={CheckCircle2} tone="green" detail="Successfully closed" />
      </section>
      <section className="content-card">
        <div className="card-heading-row"><div><h2>Recent complaints</h2><p>Your latest support activity</p></div><SearchBar value={search} onChange={setSearch} /></div>
        {filtered.length ? (
          <div className="table-wrap"><table><thead><tr><th>ID</th><th>Complaint</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th /></tr></thead>
            <tbody>{filtered.slice(0, 6).map((item) => (
              <tr key={item.id}><td className="table-id">{item.id}</td><td><strong>{item.title}</strong></td><td>{item.category}</td><td>{item.priority}</td><td><StatusBadge status={item.status} /></td><td>{item.date}</td><td><Link className="table-action" to={`/complaints/${item.id}`}>View</Link></td></tr>
            ))}</tbody>
          </table></div>
        ) : <EmptyState />}
      </section>
    </div>
  );
}
