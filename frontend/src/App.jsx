import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Internships from "./pages/Internships";
import CVAnalysis from "./pages/CVAnalysis";
import SkillGap from "./pages/SkillGap";
import AIAssistant from "./pages/AIAssistant";
import Applications from "./pages/Applications";
import AdminDashboard from "./pages/AdminDashboard";

import StudentLayout from "./layouts/StudentLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Panel */}

        <Route element={<StudentLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/cv-analysis" element={<CVAnalysis />} />
          <Route path="/skill-gap" element={<SkillGap />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/applications" element={<Applications />} />
        </Route>

        {/* Admin Dashboard Preview */}

        <Route path="/admin-preview" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;