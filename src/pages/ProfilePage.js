import { useState } from "react";

const initialProjects = [
  {
    id: "p1",
    title: "HireSmart - AI Job Portal",
    description:
      "Built a responsive multi-page React app with routing, global state via Context API, and localStorage persistence for saved/applied workflows."
  },
  {
    id: "p2",
    title: "Recruitment Dashboard UI",
    description:
      "Designed and implemented a recruiter dashboard with analytics cards, candidate pipelines, and accessible interaction patterns."
  }
];

function ProfilePage() {
  const [resumeName, setResumeName] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState(["React", "JavaScript", "UI Design"]);
  const [about, setAbout] = useState(
    "Frontend developer focused on building modern, high-performance interfaces with clean UX and production-ready architecture."
  );
  const [projects] = useState(initialProjects);
  const [contact] = useState({
    email: "youremail@example.com",
    phone: "+91 98765 43210",
    linkedin: "linkedin.com/in/yourprofile",
    github: "github.com/yourusername"
  });

  const onResumeUpload = (event) => {
    const file = event.target.files && event.target.files[0];
    setResumeName(file ? file.name : "");
  };

  const addSkill = () => {
    const value = skillInput.trim();
    if (!value || skills.includes(value)) return;
    setSkills((prev) => [...prev, value]);
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    setSkills((prev) => prev.filter((item) => item !== skill));
  };

  return (
    <div className="container page-enter profile-layout">
      <section className="panel portfolio-section">
        <h1>Profile</h1>
        <p className="muted">Manage your resume and key skills.</p>
        <label className="resume-upload">
          Upload Resume
          <input type="file" accept=".pdf,.doc,.docx" onChange={onResumeUpload} />
        </label>
        {resumeName ? <p className="success-text">Uploaded: {resumeName}</p> : null}
      </section>

      <section className="panel portfolio-section">
        <h2>About</h2>
        <textarea
          className="about-input"
          rows="5"
          value={about}
          onChange={(event) => setAbout(event.target.value)}
        />
      </section>

      <section className="panel portfolio-section">
        <h2>Skills</h2>
        <div className="skill-editor">
          <input
            type="text"
            placeholder="Add a skill"
            value={skillInput}
            onChange={(event) => setSkillInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addSkill();
              }
            }}
          />
          <button className="btn btn-primary" onClick={addSkill}>
            Add
          </button>
        </div>
        <div className="skill-tags">
          {skills.map((skill) => (
            <button key={skill} className="skill-tag" onClick={() => removeSkill(skill)}>
              {skill} x
            </button>
          ))}
        </div>
      </section>

      <section className="panel portfolio-section projects-section">
        <h2>Project Descriptions</h2>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-item" key={project.id}>
              <h3>{project.title}</h3>
              <p className="muted">{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel portfolio-section contact-section">
        <h2>Contact</h2>
        <div className="contact-grid">
          <p>
            <strong>Email:</strong> {contact.email}
          </p>
          <p>
            <strong>Phone:</strong> {contact.phone}
          </p>
          <p>
            <strong>LinkedIn:</strong> {contact.linkedin}
          </p>
          <p>
            <strong>GitHub:</strong> {contact.github}
          </p>
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;
