import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      const token = sessionStorage.getItem("access_token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const [profileRes, internshipRes, skillRes] =
          await Promise.all([
            api.get("profile/", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),
            api.get("internships/"),
            api.get("skills/"),
          ]);

        const student = profileRes.data;

        const internships = Array.isArray(internshipRes.data)
          ? internshipRes.data
          : internshipRes.data.results || [];

        const skills = Array.isArray(skillRes.data)
          ? skillRes.data
          : skillRes.data.results || [];

        const normalize = (value) =>
          String(value || "").trim().toLowerCase();

        const studentSkills = new Set(
          (student.skills || [])
            .map((id) =>
              skills.find(
                (skill) => String(skill.id) === String(id)
              )?.title
            )
            .filter(Boolean)
            .map(normalize)
        );

        const matched = internships
          .map((internship) => {
            const required = [
              ...new Set(
                String(internship.required_skills || "")
                  .split(/[,;\n]+/)
                  .map(normalize)
                  .filter(Boolean)
              ),
            ];

            if (!required.length) return null;

            const matchingSkills = required.filter((skill) =>
              studentSkills.has(skill)
            );

            const score = Math.round(
              (matchingSkills.length / required.length) * 100
            );

            return {
              ...internship,
              score,
            };
          })
          .filter((item) => item && item.score >= 50)
          .sort((a, b) => b.score - a.score);

        if (!cancelled) {
          setProfile(student);
          setRecommendations(matched);
        }
      } catch (err) {
        if (cancelled) return;

        if (err.response?.status === 401) {
          sessionStorage.removeItem("access_token");
          navigate("/login", { replace: true });
        } else {
          setError("Unable to load dashboard. Please refresh.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p role="alert">{error}</p>;

  const fields = [
    profile?.name,
    profile?.email,
    profile?.education,
    profile?.interest,
    profile?.phone,
    profile?.cgpa,
    profile?.career_goal,
    profile?.resume_file,
    profile?.skills?.length,
  ];

  const completion = Math.round(
    (fields.filter(Boolean).length / fields.length) * 100
  );

  const statistics = [
    {
      title: "Profile Completion",
      value: `${completion}%`,
      subtitle: "Keep building your profile",
    },
    {
      title: "CV Score",
      value: "—",
      subtitle: "Analyze your CV",
    },
    {
      title: "Matched Internships",
      value: recommendations.length,
      subtitle: "At least 50% skill match",
    },
    {
      title: "Applications",
      value: "—",
      subtitle: "Track your progress",
    },
  ];

  return (
    <div className="fp-dashboard">
      <h1>Welcome, {profile?.name || "Student"}</h1>

      <p className="fp-subtitle">
        Here is a quick look at your career progress.
      </p>

      <div className="fp-stats">
        {statistics.map((item) => (
          <div className="fp-stat-card" key={item.title}>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
            <small>{item.subtitle}</small>
          </div>
        ))}
      </div>

      <div className="fp-overview">
        <section className="fp-card">
          <h2>Recommended Internships</h2>

          {recommendations.length === 0 && (
            <p>No matching internships yet. Update your skills.</p>
          )}

          {recommendations.slice(0, 3).map((item) => (
            <div className="fp-match-item" key={item.job_id}>
              <h4>{item.title}</h4>

              <strong>{item.score}% Skill Match</strong>

              <div className="fp-progress">
                <div style={{ width: `${item.score}%` }} />
              </div>
            </div>
          ))}

          <Link to="/internships">Browse Internships</Link>
        </section>

        <section className="fp-card fp-teal">
          <h2>Skill Progress</h2>

          <p>Skills added: {profile?.skills?.length || 0}</p>

          <Link to="/profile">Update your skills</Link>
        </section>
      </div>

      <section className="fp-card fp-quick-actions">
        <h2>Quick Actions</h2>

        <div className="fp-buttons">
          <Link to="/cv-analysis">Upload your CV</Link>
          <Link to="/internships">Browse Internships</Link>
          <Link to="/ai-assistant">Ask the AI Assistant</Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;