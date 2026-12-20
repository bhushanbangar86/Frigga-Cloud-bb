import { Navigate, Route, Routes } from "react-router-dom";
import { ComplaintProvider } from "./context/ComplaintContext";
import DashboardLayout from "./layouts/DashboardLayout";
import CustomerDashboard from "./pages/CustomerDashboard";
import CreateComplaint from "./pages/CreateComplaint";
import MyComplaints from "./pages/MyComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import AdminDashboard from "./pages/AdminDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ComplaintProvider>
      <Routes>
        <Route element={<DashboardLayout role="customer" />}>
          <Route path="/" element={<CustomerDashboard />} />
          <Route path="/dashboard" element={<CustomerDashboard />} />
          <Route path="/create-complaint" element={<CreateComplaint />} />
          <Route path="/my-complaints" element={<MyComplaints />} />
        </Route>

        <Route path="/complaints/:id" element={<DashboardLayout role="customer"><ComplaintDetails /></DashboardLayout>} />

        <Route
          path="/admin/dashboard"
          element={<DashboardLayout role="admin"><AdminDashboard /></DashboardLayout>}
        />
        <Route
          path="/agent/dashboard"
          element={<DashboardLayout role="agent"><AgentDashboard /></DashboardLayout>}
        />

        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ComplaintProvider>
  );
}

export default App;
