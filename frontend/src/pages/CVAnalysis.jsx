import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/CVAnalysis.css";

function CVAnalysis() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setMessage("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (!/\.(pdf|docx)$/i.test(selectedFile.name)) {
      setError("Please select a PDF or DOCX file.");
      setFile(null);
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      setFile(null);
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select your CV first.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    const formData = new FormData();
    formData.append("resume_file", file);

    try {
      await api.patch("profile/", formData, {
        headers: {
          Authorization:
            `Bearer ${sessionStorage.getItem("access_token")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("CV uploaded successfully.");
    } catch (err) {
      if (err.response?.status === 401) {
        sessionStorage.removeItem("access_token");
        navigate("/login", { replace: true });
      } else {
        setError("CV upload failed. Please try again.");
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="cv-page">
      <h1>CV Analysis</h1>

      <section className="cv-card">
        <h3>Upload your CV</h3>

        <p>
          Choose a PDF or DOCX file to upload your CV.
          Maximum file size: 5 MB.
        </p>

        <form
          className="cv-upload-form"
          onSubmit={handleUpload}
        >
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileChange}
          />

          <button
            type="submit"
            className="cv-upload-btn"
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload CV"}
          </button>
        </form>

        {message && (
          <p className="cv-success">{message}</p>
        )}

        {error && (
          <p className="login-error">{error}</p>
        )}
      </section>

      <div className="cv-results">
        <section className="cv-card teal">
          <h3>Analysis Summary</h3>

          <p>Overall CV Score: — / 100</p>
          <p>Education: Pending analysis</p>
          <p>Skills: Pending analysis</p>
          <p>Experience: Pending analysis</p>
        </section>

        <section className="cv-card">
          <h3>Suggestions</h3>

          <p>
            Personalized CV improvement suggestions will
            appear here after the AI analysis service
            is connected.
          </p>
        </section>
      </div>
    </div>
  );
}

export default CVAnalysis;
