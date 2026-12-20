import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ComplaintCard({ complaint }) {
  return (
    <article className="complaint-card">
      <div>
        <small>{complaint.id}</small>
        <h3>{complaint.title}</h3>
        <p>{complaint.category} · {complaint.priority} priority</p>
      </div>
      <StatusBadge status={complaint.status} />
      <Link to={`/complaints/${complaint.id}`} aria-label={`View ${complaint.title}`}><ArrowRight size={18} /></Link>
    </article>
  );
}
