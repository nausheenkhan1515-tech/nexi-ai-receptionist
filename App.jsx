import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import Chatbot from "./pages/Chatbot";
import VoiceAssistant from "./pages/VoiceAssistant";
import RequestForm from "./pages/RequestForm";
import MyRequests from "./pages/MyRequests";
import Notifications from "./pages/Notifications";
import HRDashboard from "./pages/HRDashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import LeaveRequests from "./pages/LeaveRequests";
import InterviewScheduling from "./pages/InterviewScheduling";
import HRActivity from "./pages/HRActivity";
import ManagerDashboard from "./pages/ManagerDashboard";
import Analytics from "./pages/Analytics";
import AISettings from "./pages/AISettings";
import SystemSettings from "./pages/SystemSettings";
import Protected from "./components/Protected";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { useApp } from "./context/AppContext";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-4 md:p-6">
        <Topbar />
        {children}
      </main>
    </div>
  );
}

export default function App() {
  const { currentUser } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Protected roles={["user"]}><Layout><UserDashboard /></Layout></Protected>} />
      <Route path="/chatbot" element={<Protected roles={["user"]}><Layout><Chatbot /></Layout></Protected>} />
      <Route path="/voice" element={<Protected roles={["user"]}><Layout><VoiceAssistant /></Layout></Protected>} />
      <Route path="/request-form" element={<Protected roles={["user"]}><Layout><RequestForm /></Layout></Protected>} />
      <Route path="/my-requests" element={<Protected roles={["user"]}><Layout><MyRequests /></Layout></Protected>} />
      <Route path="/notifications" element={<Protected><Layout><Notifications /></Layout></Protected>} />

      <Route path="/hr" element={<Protected roles={["hr"]}><Layout><HRDashboard /></Layout></Protected>} />
      <Route path="/employees" element={<Protected roles={["hr", "manager"]}><Layout><EmployeeManagement /></Layout></Protected>} />
      <Route path="/leaves" element={<Protected roles={["hr", "manager"]}><Layout><LeaveRequests /></Layout></Protected>} />
      <Route path="/interviews" element={<Protected roles={["hr", "manager"]}><Layout><InterviewScheduling /></Layout></Protected>} />
      <Route path="/hr-activity" element={<Protected roles={["hr"]}><Layout><HRActivity /></Layout></Protected>} />

      <Route path="/manager" element={<Protected roles={["manager"]}><Layout><ManagerDashboard /></Layout></Protected>} />
      <Route path="/analytics" element={<Protected roles={["manager"]}><Layout><Analytics /></Layout></Protected>} />
      <Route path="/ai-settings" element={<Protected roles={["manager"]}><Layout><AISettings /></Layout></Protected>} />
      <Route path="/settings" element={<Protected roles={["manager"]}><Layout><SystemSettings /></Layout></Protected>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}