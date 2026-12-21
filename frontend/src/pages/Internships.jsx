import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Internships.css";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInternships = async () => {
      try {
        const response = await api.get("internships/");
        setInternships(response.data);
      } catch {
        setError("Unable to load internships.");
      } finally {
        setLoading(false);
      }
    };

    loadInternships();
  }, []);

  const availableSkills = [
    ...new Set(
      internships.flatMap((item) =>
        (item.required_skills || "")
          .split(/[,;\n]+/)
          .map((skill) => skill.trim())
          .filter(Boolean)
      )
    ),
  ];

  const filteredInternships = internships.filter((item) => {
    const text =
      `${item.title} ${item.required_skills}`.toLowerCase();

    const matchesSearch = text.includes(search.toLowerCase());

    const matchesSkill =
      skillFilter === "" ||
      (item.required_skills || "")
        .toLowerCase()
        .includes(skillFilter.toLowerCase());

    return matchesSearch && matchesSkill;
  });

  return (
    <div className="internships-page">
      <h1>Explore internships</h1>

      <div className="internship-filters">
        <div className="internship-search">
          <label>Search by role or skill</label>

          <input
            type="text"
            placeholder="e.g. Frontend Developer"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="internship-filter">
          <label>Filter by skill</label>

          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
          >
            <option value="">All skills</option>

            {availableSkills.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p>Loading internships...</p>}

      {error && <p className="login-error">{error}</p>}

      {!loading && !error &&
        filteredInternships.length === 0 && (
          <div className="internship-empty">
            No internships found.
          </div>
      )}

      <div className="internship-list">
        {filteredInternships.map((item) => (
          <div className="internship-card" key={item.id}>
            <div className="internship-card-header">
              <div>
                <h3>{item.title}</h3>

                <p>
                  Required skills: {item.required_skills}
                </p>
              </div>

              <button
                className="view-details-btn"
                onClick={() =>
                  setSelected(
                    selected === item.id ? null : item.id
                  )
                }
              >
                {selected === item.id
                  ? "Hide Details"
                  : "View Details"}
              </button>
            </div>

            {selected === item.id && (
              <div className="internship-details">
                <p>Job ID: {item.job_id}</p>

                <p>
                  Required skills: {item.required_skills}
                </p>

                <p>
                  Posted:{" "}
                  {new Date(
                    item.created_at
                  ).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Internships;