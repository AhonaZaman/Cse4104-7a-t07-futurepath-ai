import { Link } from "react-router-dom";
import "../styles/AdminDashboard.css";

const adminURL = "http://127.0.0.1:8000/admin/";

function AdminDashboard() {
  const statistics = [
    {
      title: "Total Students",
      value: "250",
      description: "Registered students",
    },
    {
      title: "Internships",
      value: "48",
      description: "Available listings",
    },
    {
      title: "Applications",
      value: "135",
      description: "Submitted applications",
    },
  ];

  return (
    <div className="admin-layout">
      <header className="admin-header">
        <Link to="/" className="auth-logo">
          <span className="auth-logo-icon">F</span>
          FuturePath AI
        </Link>

        <a href={adminURL} className="admin-account">
          Admin Login
        </a>
      </header>

      <div className="admin-body">
        <aside className="admin-sidebar">
          <div className="admin-menu">
            <Link
              to="/admin-preview"
              className="admin-link active"
            >
              Dashboard
            </Link>

            <a
              href={`${adminURL}auth/user/`}
              className="admin-link"
            >
              Manage Users
            </a>

            <a
              href={`${adminURL}accounts/internship/`}
              className="admin-link"
            >
              Manage Internships
            </a>

            <a
              href={`${adminURL}accounts/application/`}
              className="admin-link"
            >
              Applications
            </a>
          </div>

          <Link to="/" className="admin-link">
            Back to Home
          </Link>
        </aside>

        <main className="admin-content">
          <h1>Admin Dashboard</h1>

          <p className="admin-subtitle">
            Overview of platform activity.
          </p>

          <p className="admin-demo">
            Demo preview — statistics below are sample values.
          </p>

          <div className="admin-stats">
            {statistics.map((item) => (
              <div className="admin-stat-card" key={item.title}>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <small>{item.description}</small>
              </div>
            ))}
          </div>

          <div className="admin-management-grid">
            <section className="admin-management-card">
              <h3>User Management</h3>

              <ul>
                <li>View student accounts</li>
                <li>Edit user information</li>
                <li>Manage account access</li>
              </ul>
            </section>

            <section className="admin-management-card teal">
              <h3>Internship Management</h3>

              <ul>
                <li>Add new internship</li>
                <li>Update internship details</li>
                <li>Remove expired internships</li>
              </ul>
            </section>
          </div>

          <div className="admin-actions">
            <a
              href={`${adminURL}auth/user/`}
              className="manage-users-btn"
            >
              Manage Users
            </a>

            <a
              href={`${adminURL}accounts/internship/`}
              className="manage-internships-btn"
            >
              Manage Internships
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;