import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import { useComplaints } from "../context/ComplaintContext";

export default function MyComplaints() {
  const { complaints } = useComplaints();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const filtered = complaints.filter((item) =>
    `${item.id} ${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase())
    && (status === "All" || item.status === status)
    && (priority === "All" || item.priority === priority),
  );

  return (
    <div className="page-stack">
      <div className="page-heading-row"><div><span className="page-kicker">SUPPORT HISTORY</span><h1>My complaints</h1><p>Search, filter, and review your support requests.</p></div><Link className="button button-primary" to="/create-complaint"><Plus size={17} /> New complaint</Link></div>
      <section className="content-card">
        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <div className="filter-group">
            <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Closed</option></select>
            <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority"><option>All</option><option>Low</option><option>Medium</option><option>High</option></select>
          </div>
        </div>
        {filtered.length ? (
          <div className="table-wrap"><table><thead><tr><th>Complaint ID</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th>Action</th></tr></thead><tbody>
            {filtered.map((item) => <tr key={item.id}><td className="table-id">{item.id}</td><td><strong>{item.title}</strong></td><td>{item.category}</td><td><span className={`priority-dot priority-${item.priority.toLowerCase()}`}>{item.priority}</span></td><td><StatusBadge status={item.status} /></td><td>{item.date}</td><td><Link className="table-action" to={`/complaints/${item.id}`}>View details</Link></td></tr>)}
          </tbody></table></div>
        ) : <EmptyState />}
      </section>
    </div>
  );
}
