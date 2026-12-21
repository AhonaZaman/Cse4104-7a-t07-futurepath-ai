import { useState } from "react";
import "../styles/Applications.css";

function Applications() {
  const [statusFilter, setStatusFilter] = useState("");

  const applications = [
    {
      id: "DEMO-APP-001",
      internship: "Frontend Developer Intern",
      company: "Demo Company A",
      date: "12 Dec 2026",
      status: "Pending",
    },
    {
      id: "DEMO-APP-002",
      internship: "Python Developer Intern",
      company: "Demo Company B",
      date: "15 Dec 2026",
      status: "Accepted",
    },
    {
      id: "DEMO-APP-003",
      internship: "Data Science Intern",
      company: "Demo Company C",
      date: "18 Dec 2026",
      status: "Shortlisted",
    },
  ];

  const filteredApplications = applications.filter(
    (item) =>
      statusFilter === "" ||
      item.status === statusFilter
  );

  return (
    <div className="applications-page">
      <h1>Application Tracking</h1>

      <p className="applications-subtitle">
        Keep track of the internships you have applied for.
      </p>

      <section className="applications-card">
        <p className="applications-demo">
          Demo preview — these are sample applications.
        </p>

        <div className="application-filter">
          <label>Filter by status</label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="application-table-wrapper">
          <table className="application-table">
            <thead>
              <tr>
                <th>Internship</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="4">No applications found.</td>
                </tr>
              ) : (
                filteredApplications.map((item) => (
                  <tr key={item.id}>
                    <td>{item.internship}</td>
                    <td>{item.company}</td>
                    <td>{item.date}</td>

                    <td>
                      <span
                        className={
                          `application-status ${item.status.toLowerCase()}`
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Applications;