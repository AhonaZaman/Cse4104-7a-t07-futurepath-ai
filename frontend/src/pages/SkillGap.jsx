import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/SkillGap.css";

function SkillGap() {
  const [currentSkills, setCurrentSkills] = useState([]);
  const [internships, setInternships] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [profile, skills, jobs] = await Promise.all([
          api.get("profile/", {
            headers: {
              Authorization:
                `Bearer ${sessionStorage.getItem("access_token")}`,
            },
          }),
          api.get("skills/"),
          api.get("internships/"),
        ]);

        const studentSkills = skills.data
          .filter((skill) =>
            profile.data.skills.includes(skill.id)
          )
          .map((skill) => skill.title);

        setCurrentSkills(studentSkills);
        setInternships(jobs.data);

        if (jobs.data.length > 0) {
          setSelectedRole(String(jobs.data[0].id));
        }
      } catch (err) {
        if (err.response?.status === 401) {
          sessionStorage.removeItem("access_token");
          navigate("/login", { replace: true });
        } else {
          setError("Unable to load skill information.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  const selectedInternship = internships.find(
    (item) => String(item.id) === selectedRole
  );

  const requiredSkills = [
    ...new Set(
      (selectedInternship?.required_skills || "")
        .split(/[,;\n]+/)
        .map((skill) => skill.trim())
        .filter(Boolean)
    ),
  ];

  const missingSkills = requiredSkills.filter(
    (skill) =>
      !currentSkills.some(
        (current) =>
          current.toLowerCase() === skill.toLowerCase()
      )
  );

  const matchedSkills =
    requiredSkills.length - missingSkills.length;

  const matchPercentage = requiredSkills.length
    ? Math.round(
        (matchedSkills / requiredSkills.length) * 100
      )
    : 0;

  if (loading) {
    return <p>Loading skill information...</p>;
  }

  return (
    <div className="skillgap-page">
      <h1>Skill Gap &amp; Learning Roadmap</h1>

      {error && <p className="login-error">{error}</p>}

      <section className="skillgap-card">
        <h3>Choose your career goal</h3>

        <p>
          Select a role to compare your skills with
          the required skills.
        </p>

        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option value="">Select a career role</option>

          {internships.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        {selectedInternship && (
          <div className="skill-match">
            <strong>Skill Match: {matchPercentage}%</strong>

            <div className="match-bar">
              <div
                className="match-fill"
                style={{ width: `${matchPercentage}%` }}
              />
            </div>
          </div>
        )}
      </section>

      <div className="skillgap-grid">
        <section className="skillgap-card teal">
          <h3>Your Current Skills</h3>

          {currentSkills.length ? (
            <ul>
              {currentSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p>Add skills from My Profile.</p>
          )}
        </section>

        <section className="skillgap-card">
          <h3>Skills to Improve</h3>

          {!selectedInternship ? (
            <p>Select a career role first.</p>
          ) : missingSkills.length ? (
            <ul>
              {missingSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ) : requiredSkills.length ? (
            <p>You meet all listed skill requirements.</p>
          ) : (
            <p>No required skills listed.</p>
          )}
        </section>
      </div>

      <section className="skillgap-card teal">
        <h3>Suggested Learning Roadmap</h3>

        {missingSkills.length ? (
          <ol>
            {missingSkills.map((skill) => (
              <li key={skill}>
                Learn {skill} fundamentals and
                complete a practice project.
              </li>
            ))}
          </ol>
        ) : (
          <p>
            {selectedInternship && requiredSkills.length
              ? "Continue practicing and build portfolio projects."
              : "Select a career role to generate a roadmap."}
          </p>
        )}
      </section>
    </div>
  );
}

export default SkillGap;