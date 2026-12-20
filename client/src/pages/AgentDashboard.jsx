import { useState } from "react";
import { AlertCircle, CheckCircle2, Clock3, TicketCheck } from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import ComplaintCard from "../components/ComplaintCard";
import SearchBar from "../components/SearchBar";
import { useComplaints } from "../context/ComplaintContext";

export default function AgentDashboard() {
  const { complaints, updateComplaint, addComment } = useComplaints();
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");
  const [selectedId, setSelectedId] = useState("QF-1048");
  const agentComplaints = complaints.filter((item) => item.assignedAgent === "Zara Khan" || item.id === "QF-1048");
  const selected = complaints.find((item) => item.id === selectedId) || agentComplaints[0];
  const visible = agentComplaints.filter((item) => `${item.id} ${item.title}`.toLowerCase().includes(search.toLowerCase()));
  const count = (status) => agentComplaints.filter((item) => item.status === status).length;

  function saveNote() {
    if (!selected || !note.trim()) return;
    addComment(selected.id, note.trim(), "Zara Khan");
    setNote("");
  }

  return (
    <div className="page-stack">
      <div className="page-heading-row"><div><span className="page-kicker">AGENT WORKSPACE</span><h1>Good morning, Zara</h1><p>Review your assignments and help customers move forward.</p></div></div>
      <section className="stats-grid">
        <StatCard label="Assigned" value={agentComplaints.length} icon={TicketCheck} tone="indigo" />
        <StatCard label="Pending" value={count("Pending")} icon={Clock3} tone="amber" />
        <StatCard label="In progress" value={count("In Progress")} icon={AlertCircle} tone="blue" />
        <StatCard label="Resolved" value={count("Resolved")} icon={CheckCircle2} tone="green" />
      </section>
      <div className="agent-grid">
        <section className="content-card agent-list"><div className="card-heading-row"><div><h2>My assigned complaints</h2><p>{agentComplaints.length} active requests</p></div></div><SearchBar value={search} onChange={setSearch} />{visible.length ? <div className="complaint-card-list">{visible.map((item) => <button type="button" className={`complaint-card-button ${selected?.id === item.id ? "selected" : ""}`} key={item.id} onClick={() => setSelectedId(item.id)}><ComplaintCard complaint={item} /></button>)}</div> : <EmptyState />}</section>
        {selected && <section className="content-card resolution-panel"><div className="card-heading-row"><div><span className="table-id">{selected.id}</span><h2>{selected.title}</h2></div><StatusBadge status={selected.status} /></div><p className="resolution-description">{selected.description}</p><label>Resolution status<select value={selected.status} onChange={(event) => updateComplaint(selected.id, { status: event.target.value })}><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Closed</option></select></label><label>Resolution note<textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Document the action taken or next step..." rows="4" /></label><button type="button" className="button button-primary" onClick={saveNote}>Save resolution note</button></section>}
      </div>
    </div>
  );
}
