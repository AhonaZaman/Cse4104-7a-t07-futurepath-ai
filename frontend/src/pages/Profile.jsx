import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Profile.css";

function Profile() {
  const [form, setForm] = useState(null);
  const [skills, setSkills] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const authHeaders = () => ({
    Authorization:
      `Bearer ${sessionStorage.getItem("access_token")}`,
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get("profile/", {
          headers: authHeaders(),
        });

        const student = response.data;
        const education = student.education || "";

        const getEducation = (field) =>
          education
            .split("\n")
            .find((line) => line.startsWith(`${field}:`))
            ?.split(":")
            .slice(1)
            .join(":")
            .trim() || "";

        setForm({
          name: student.name || "",
          email: student.email || "",
          university: getEducation("University"),
          department: getEducation("Department"),
          semester: getEducation("Semester"),
          interest: student.interest || "",
          career_goal: student.career_goal || "",
          phone: student.phone || "",
          cgpa: student.cgpa ?? "",
          skills: student.skills || [],
        });

        try {
          const skillResponse = await api.get("skills/");
          setSkills(skillResponse.data);
        } catch {
          setError("Skills could not be loaded.");
        }
      } catch (err) {
        if (err.response?.status === 401) {
          sessionStorage.removeItem("access_token");
          navigate("/login", { replace: true });
        } else {
          setError("Unable to load profile.");
        }
      }
    };

    loadProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSkillChange = (id) => {
    setForm((previous) => ({
      ...previous,
      skills: previous.skills.includes(id)
        ? previous.skills.filter((skill) => skill !== id)
        : [...previous.skills, id],
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      await api.patch(
        "profile/",
        {
          name: form.name,
          phone: form.phone,
          cgpa: form.cgpa === "" ? null : form.cgpa,
          education:
            `University: ${form.university}\n` +
            `Department: ${form.department}\n` +
            `Semester: ${form.semester}`,
          interest: form.interest,
          career_goal: form.career_goal,
          skills: form.skills,
        },
        {
          headers: authHeaders(),
        }
      );

      setMessage("Profile updated successfully.");
    } catch (err) {
      if (err.response?.status === 401) {
        sessionStorage.removeItem("access_token");
        navigate("/login", { replace: true });
      } else {
        setError("Unable to save profile. Check your information.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return <p>{error || "Loading profile..."}</p>;
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <section className="profile-card">
        <h3>Personal Information</h3>

        <form onSubmit={handleSave}>
          <div className="profile-grid">
            <div className="profile-field">
              <label>Full name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label>Email address</label>
              <input
                type="email"
                value={form.email}
                readOnly
              />
            </div>

            <div className="profile-field">
              <label>University</label>
              <input
                name="university"
                value={form.university}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label>Department</label>
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label>Current semester</label>
              <select
                name="semester"
                value={form.semester}
                onChange={handleChange}
              >
                <option value="">Select semester</option>

                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    Semester {i + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="profile-field">
              <label>Career interest</label>
              <input
                name="interest"
                value={form.interest}
                onChange={handleChange}
                placeholder="Web Development"
              />
            </div>

            <div className="profile-field">
              <label>Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone number"
              />
            </div>

            <div className="profile-field">
              <label>CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="9.99"
                name="cgpa"
                value={form.cgpa}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="profile-field">
            <label>Career goal</label>
            <input
              name="career_goal"
              value={form.career_goal}
              onChange={handleChange}
              placeholder="Your future career goal"
            />
          </div>

          <div className="profile-field">
            <label>Technical skills</label>

            <div className="skill-options">
              {skills.length === 0 ? (
                <p>No skills available yet.</p>
              ) : (
                skills.map((skill) => (
                  <label key={skill.id}>
                    <input
                      type="checkbox"
                      checked={form.skills.includes(skill.id)}
                      onChange={() =>
                        handleSkillChange(skill.id)
                      }
                    />
                    {skill.title}
                  </label>
                ))
              )}
            </div>
          </div>

          {message && (
            <p className="profile-success">{message}</p>
          )}

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="save-profile-btn"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Profile;