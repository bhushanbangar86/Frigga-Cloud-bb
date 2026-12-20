import { useMemo, useState } from "react";
import { ArrowLeft, MessageCircle, Send } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import { useComplaints } from "../context/ComplaintContext";

export default function ComplaintDetails() {
  const { id } = useParams();
  const { complaints, addComment } = useComplaints();
  const complaint = complaints.find((item) => item.id === id);
  const [comment, setComment] = useState("");
  const history = useMemo(() => complaint?.statusHistory || [], [complaint]);

  if (!complaint) return <div className="content-card"><EmptyState title="Complaint not found" description="This complaint is not available in the current workspace." /></div>;

  function submitComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    addComment(complaint.id, comment.trim(), "Priya Shah");
    setComment("");
  }

  return (
    <div className="page-stack">
      <Link className="back-link" to="/my-complaints"><ArrowLeft size={16} /> Back to complaints</Link>
      <div className="details-heading"><div><span className="table-id">{complaint.id}</span><h1>{complaint.title}</h1></div><StatusBadge status={complaint.status} /></div>
      <div className="details-grid">
        <div className="page-stack details-main">
          <section className="content-card detail-section"><h2>Description</h2><p>{complaint.description}</p></section>
          <section className="content-card detail-section"><div className="card-heading-row"><h2>Status history</h2></div><div className="timeline">{history.map((item, index) => <div className="timeline-item" key={`${item.status}-${index}`}><span className={index === history.length - 1 ? "timeline-current" : ""} /><div><strong>{item.status}</strong><p>{item.note}</p><small>{item.date}</small></div></div>)}</div></section>
          <section className="content-card detail-section"><h2>Comments</h2>{complaint.comments.length ? <div className="comment-list">{complaint.comments.map((item) => <article className="comment" key={item.id}><span className="avatar small">{item.author.split(" ").map((part) => part[0]).join("")}</span><div><div><strong>{item.author}</strong><small>{item.date}</small></div><p>{item.message}</p></div></article>)}</div> : <p className="muted-message">No comments yet.</p>}<form className="comment-form" onSubmit={submitComment}><MessageCircle size={17} /><input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment..." /><button type="submit" aria-label="Send comment"><Send size={16} /></button></form></section>
        </div>
        <aside className="content-card detail-sidebar"><h2>Complaint details</h2><dl><div><dt>Category</dt><dd>{complaint.category}</dd></div><div><dt>Priority</dt><dd><span className={`priority-dot priority-${complaint.priority.toLowerCase()}`}>{complaint.priority}</span></dd></div><div><dt>Created</dt><dd>{complaint.date}</dd></div><div><dt>Assigned agent</dt><dd>{complaint.assignedAgent}</dd></div></dl></aside>
      </div>
    </div>
  );
}
