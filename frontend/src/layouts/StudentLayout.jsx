import { Link, Navigate, Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";

function StudentLayout() {
  if (!sessionStorage.getItem("access_token")) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="student-layout">
      <header className="student-header">
        <Link to="/dashboard" className="auth-logo">
          <span className="auth-logo-icon">F</span>
          FuturePath AI
        </Link>

        <div className="student-header-right">
          <Link to="/profile" className="account-btn">
            Student Account
          </Link>
        </div>
      </header>

      <div className="student-body">
        <Sidebar />

        <main className="student-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default StudentLayout;