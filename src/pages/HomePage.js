import { useState } from "react";
import { useNavigate } from "react-router-dom";

const featuredCompanies = [
  "NovaStack Labs",
  "PixelMind AI",
  "QuantArc Systems",
  "CloudPulse",
  "DeepNest Labs"
];

function HomePage() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const query = keyword.trim();
    navigate(query ? `/jobs?keyword=${encodeURIComponent(query)}` : "/jobs");
  };

  return (
    <div className="container page-enter">
      <section className="hero">
        <div className="hero-content">
          <p className="kicker">AI-Native Hiring Platform</p>
          <h1 className="hero-title">Land Better Jobs Faster With HireSmart</h1>
          <p>
            Explore curated jobs, save opportunities, and track applications in one premium,
            distraction-free portal.
          </p>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              value={keyword}
              placeholder="Search job title or company..."
              onChange={(event) => setKeyword(event.target.value)}
            />
            <button className="btn btn-primary hero-cta-btn" type="submit">
              Start Your Job Search
            </button>
          </form>
        </div>
        <div className="hero-card">
          <p>Trusted by top employers</p>
          <h3>12k+</h3>
          <span>Monthly active candidates</span>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Companies</h2>
        <div className="company-grid">
          {featuredCompanies.map((company) => (
            <article key={company} className="company-card">
              <p>{company}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to accelerate your next career move?</h2>
        <p>Discover handpicked roles and keep your applications organized end-to-end.</p>
        <button className="btn btn-primary" onClick={() => navigate("/jobs")}>
          Browse Opportunities
        </button>
      </section>
    </div>
  );
}

export default HomePage;
