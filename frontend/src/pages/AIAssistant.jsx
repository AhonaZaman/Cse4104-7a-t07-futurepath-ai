import { useState } from "react";
import "../styles/AIAssistant.css";

function AIAssistant() {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! How can I help with your career?",
    },
  ]);

  const getCareerResponse = (text) => {
    const query = text.toLowerCase();

    if (query.includes("cv") || query.includes("resume")) {
      return (
        "Improve your CV by including relevant skills, " +
        "academic projects, education, and practical experience."
      );
    }

    if (query.includes("interview")) {
      return (
        "Prepare for interviews by practicing technical questions, " +
        "communication skills, and explaining your projects."
      );
    }

    if (query.includes("internship")) {
      return (
        "To prepare for an internship, develop relevant technical " +
        "skills, improve your CV, and build practical projects."
      );
    }

    if (query.includes("python")) {
      return (
        "Start with Python fundamentals, functions, data structures, " +
        "and then build small projects to practice."
      );
    }

    if (query.includes("frontend")) {
      return (
        "Start learning HTML, CSS, and JavaScript. " +
        "Then learn React.js and build a portfolio website."
      );
    }

    if (query.includes("skill") || query.includes("roadmap")) {
      return (
        "Choose your desired career role from the Skill Gap page. " +
        "Identify missing skills and follow the suggested learning roadmap."
      );
    }

    return (
      "Please ask a question about internships, CV improvement, " +
      "interviews, Python, frontend development, or technical skills."
    );
  };

  const handleSend = (e) => {
    e.preventDefault();

    const text = question.trim();

    if (!text) return;

    const response = getCareerResponse(text);

    setMessages((previous) => [
      ...previous,
      { role: "user", text },
      { role: "assistant", text: response },
    ]);

    setQuestion("");
  };

  return (
    <div className="ai-page">
      <h1>AI Career Assistant</h1>

      <section className="ai-chat-card">
        <h3>Career Assistant</h3>

        <p className="ai-subtitle">
          Ask questions about internships, CVs, skills,
          or interviews.
        </p>

        <p className="ai-demo-notice">
          Demo mode — Gemini AI is not connected yet.
        </p>

        <div className="chat-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`chat-message ${message.role}`}
            >
              {message.text}
            </div>
          ))}
        </div>

        <form
          className="chat-input-form"
          onSubmit={handleSend}
        >
          <input
            type="text"
            placeholder="Type your question here..."
            aria-label="Career question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button type="submit" className="chat-send-btn">
            Send
          </button>
        </form>
      </section>
    </div>
  );
}

export default AIAssistant;