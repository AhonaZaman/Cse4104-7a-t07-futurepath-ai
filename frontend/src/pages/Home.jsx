import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Home.css";

function Home() {
  const features = [
    {
      title: "Internship Matching",
      description: "Find relevant opportunities",
    },
    {
      title: "CV Analysis",
      description: "Get CV improvement tips",
    },
    {
      title: "Skill Gap",
      description: "Plan what to learn next",
    },
    {
      title: "AI Assistant",
      description: "Ask career questions",
    },
  ];

  return (
    <div id="home" className="home-page">
      <Navbar />

      <section id="about" className="hero-section">
        <div className="hero-content">
          <p className="hero-label">PLAN SMARTER.</p>

          <h1>Build Your Future</h1>

          <h2>with AI-powered career guidance</h2>

          <p className="hero-description">
            Discover internships, improve your CV, and
            identify the skills you need for your next
            opportunity.
          </p>

          <a href="#features" className="explore-btn">
            Explore Platform
          </a>
        </div>

        <div className="career-card">
          <p className="career-title">
            CAREER OVERVIEW
          </p>

          <div className="career-stats">
            <div className="stat-card">
              <h3>12 Matches</h3>
              <p>Internships</p>
            </div>

            <div className="stat-card purple">
              <h3>82 / 100</h3>
              <p>CV Score</p>
            </div>
          </div>

          <div className="next-step">
            <h3>Your next step</h3>
            <p>Complete your profile</p>
          </div>

          <small className="demo-label">Demo preview</small>
        </div>
      </section>

      <section id="features" className="features-section">
        <h2>Everything you need to move forward</h2>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;