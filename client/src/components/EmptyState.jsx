import { Inbox } from "lucide-react";

export default function EmptyState({ title = "No complaints found", description = "Try changing your search or filters." }) {
  return (
    <div className="empty-state">
      <span><Inbox size={24} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
