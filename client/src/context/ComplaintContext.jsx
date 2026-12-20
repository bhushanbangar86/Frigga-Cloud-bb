import { createContext, useContext, useMemo, useState } from "react";
import { mockComplaints } from "../data/mockComplaints";

const ComplaintContext = createContext(null);

export function ComplaintProvider({ children }) {
  const [complaints, setComplaints] = useState(mockComplaints);

  function createComplaint(form) {
    const nextNumber = 1049 + complaints.length;
    const complaint = {
      id: `QF-${nextNumber}`,
      title: form.title,
      description: form.description,
      category: form.category,
      priority: form.priority,
      status: "Pending",
      date: "Dec 20, 2026",
      createdAt: "2026-12-20",
      assignedAgent: "Unassigned",
      comments: [],
      statusHistory: [{ status: "Pending", note: "Complaint submitted", date: "Dec 20, 2026" }],
    };
    setComplaints((current) => [complaint, ...current]);
    return complaint;
  }

  function updateComplaint(id, changes) {
    setComplaints((current) =>
      current.map((complaint) => {
        if (complaint.id !== id) return complaint;
        const updated = { ...complaint, ...changes };
        if (changes.status) {
          updated.statusHistory = [
            ...complaint.statusHistory,
            { status: changes.status, note: "Status updated by dashboard", date: "Dec 20, 2026" },
          ];
        }
        return updated;
      }),
    );
  }

  function addComment(id, message, author = "Support Agent") {
    setComplaints((current) =>
      current.map((complaint) =>
        complaint.id === id
          ? {
              ...complaint,
              comments: [
                ...complaint.comments,
                { id: Date.now(), author, message, date: "Dec 20, 2026" },
              ],
            }
          : complaint,
      ),
    );
  }

  const value = useMemo(
    () => ({ complaints, createComplaint, updateComplaint, addComment }),
    [complaints],
  );

  return <ComplaintContext.Provider value={value}>{children}</ComplaintContext.Provider>;
}

export function useComplaints() {
  const context = useContext(ComplaintContext);
  if (!context) throw new Error("useComplaints must be used inside ComplaintProvider");
  return context;
}
