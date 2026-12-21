import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/Register.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    university: "",
    department: "",
    semester: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const names = form.name.trim().split(/\s+/);
    const email = form.email.trim().toLowerCase();

    try {
      await api.post("register/", {
        username: email,
        first_name: names[0],
        last_name: names.slice(1).join(" "),
        email,
        password: form.password,
      });

      setSuccess("Account created successfully.");

      try {
        const login = await api.post("login/", {
          username: email,
          password: form.password,
        });

        await api.patch(
          "profile/",
          {
            education:
              `University: ${form.university}\n` +
              `Department: ${form.department}\n` +
              `Semester: ${form.semester}`,
          },
          {
            headers: {
              Authorization: `Bearer ${login.data.access}`,
            },
          }
        );
      } catch {
        setSuccess(
          "Account created. Please complete your education details after login."
        );
      }
    } catch (err) {
      const data = err.response?.data;

      setError(
        data?.username?.[0] ||
        "Registration failed. Please check your information."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <header className="auth-header">
        <Link to="/" className="auth-logo">
          <span className="auth-logo-icon">F</span>
          FuturePath AI
        </Link>
      </header>

      <main className="register-container">
        <div className="register-card">
          <h1>Create your account</h1>

          <p className="register-subtitle">
            A few details to get your career journey started.
          </p>

          {success ? (
            <div className="register-success">
              <p>{success}</p>
              <Link to="/login">Go to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleRegister}>
              <div className="register-grid">
                <div className="register-field">
                  <label>Full name</label>
                  <input
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="register-field">
                  <label>Email address</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="student@example.com"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={150}
                    required
                  />
                </div>

                <div className="register-field">
                  <label>University</label>
                  <input
                    name="university"
                    placeholder="University name"
                    value={form.university}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="register-field">
                  <label>Department</label>
                  <input
                    name="department"
                    placeholder="Computer Science"
                    value={form.department}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="register-field">
                  <label>Semester</label>
                  <select
                    name="semester"
                    value={form.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select semester</option>

                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Semester {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="register-field">
                  <label>Password</label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Create password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label>Confirm password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

              {error && (
                <p className="login-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="create-account-btn"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          )}

          <p className="signup-text">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Register;