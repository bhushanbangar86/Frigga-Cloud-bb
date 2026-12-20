import { useState } from "react";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useComplaints } from "../context/ComplaintContext";

const categories = ["Technical Issue", "Billing & Payment", "Product Issue", "Service Issue", "Account Issue", "Other"];
const priorities = ["Low", "Medium", "High"];

export default function CreateComplaint() {
  const { createComplaint } = useComplaints();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "", priority: "Medium" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function validate() {
    const next = {};
    if (form.title.trim().length < 5) next.title = "Please enter a title of at least 5 characters.";
    if (form.description.trim().length < 20) next.description = "Please provide at least 20 characters of detail.";
    if (!form.category) next.category = "Please select a category.";
    return next;
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setSuccess("");
      return;
    }
    const complaint = createComplaint({ ...form, title: form.title.trim(), description: form.description.trim() });
    setSuccess(`Complaint ${complaint.id} was submitted successfully.`);
    setErrors({});
  }

  function reset() {
    setForm({ title: "", description: "", category: "", priority: "Medium" });
    setErrors({});
    setSuccess("");
  }

  return (
    <div className="page-stack narrow-page">
      <div className="page-heading-row">
        <div><span className="page-kicker">NEW REQUEST</span><h1>Create a complaint</h1><p>Tell us what happened and we will organize the next steps.</p></div>
      </div>
      <form className="content-card form-card" onSubmit={submit} noValidate>
        {success && <div className="form-success"><CheckCircle2 size={18} /><span>{success}</span><button type="button" onClick={() => navigate("/my-complaints")}>View all</button></div>}
        <div className="form-grid">
          <label className="field full-field">Complaint title *<input value={form.title} onChange={(event) => update("title", event.target.value)} placeholder="Briefly summarize the issue" />{errors.title && <small className="field-error">{errors.title}</small>}</label>
          <label className="field full-field">Detailed description *<textarea value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Describe what happened, when it started, and what you expected..." rows="6" />{errors.description && <small className="field-error">{errors.description}</small>}</label>
          <label className="field">Category *<select value={form.category} onChange={(event) => update("category", event.target.value)}><option value="">Select a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>{errors.category && <small className="field-error">{errors.category}</small>}</label>
          <label className="field">Priority<select value={form.priority} onChange={(event) => update("priority", event.target.value)}>{priorities.map((priority) => <option key={priority}>{priority}</option>)}</select></label>
        </div>
        <div className="form-actions"><button className="button button-secondary" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button><button className="button button-primary" type="submit"><Send size={16} /> Submit complaint</button></div>
      </form>
    </div>
  );
}
