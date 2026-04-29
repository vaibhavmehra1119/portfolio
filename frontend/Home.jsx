import React, { useState } from "react";
import "./Home.css";

const sections = ["home", "experience", "skills", "education", "contact"];

const Experience = () => (
  <div className="section-container">
    <h2 className="section-title">Experience</h2>
    <div className="timeline">
      <div className="timeline-item">
        <div className="timeline-dot" />
        <div className="timeline-card">
          <span className="timeline-date">Aug 2025 – Present</span>
          <h3>Associate Software Engineer</h3>
          <p className="timeline-company">Impetus Technologies</p>
          <ul className="timeline-desc" style={{ paddingLeft: '20px', marginTop: '10px', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <li style={{ marginBottom: '6px' }}>Engineered REST APIs using FastAPI to support scalable AI-driven enterprise applications.</li>
            <li style={{ marginBottom: '6px' }}>Developed a Document Intelligence System using GraphRAG with Neo4j and Qdrant, enabling efficient semantic retrieval across large document sets.</li>
            <li style={{ marginBottom: '6px' }}>Built a Natural Language-to-SQL Chatbot to generate real-time analytical insights from user queries.</li>
            <li style={{ marginBottom: '6px' }}>Designed and implemented 3+ multi-agent workflows using LangChain and LangGraph, reducing manual data processing effort by 60%.</li>
            <li style={{ marginBottom: '6px' }}>Improved system response accuracy and efficiency by integrating retrieval-augmented generation (RAG) pipelines.</li>
            <li style={{ marginBottom: '6px' }}>Recognized with Star of the Month award for high-impact contributions.</li>
          </ul>
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-dot" />
        <div className="timeline-card">
          <span className="timeline-date">Jan 2024 – Aug 2025</span>
          <h3>Associate Software Engineer</h3>
          <p className="timeline-company">Bosch Global Software Technologies</p>
          <ul className="timeline-desc" style={{ paddingLeft: '20px', marginTop: '10px', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <li style={{ marginBottom: '6px' }}>Developed and enhanced internal enterprise tools for warehouse operations used across multiple business units.</li>
            <li style={{ marginBottom: '6px' }}>Designed and implemented RESTful APIs using Spring Boot to improve system integration and functionality.</li>
            <li style={{ marginBottom: '6px' }}>Optimized JPA-based database queries, reducing data retrieval time by up to 40%.</li>
            <li style={{ marginBottom: '6px' }}>Strengthened application scalability by contributing to a microservices-based architecture.</li>
            <li style={{ marginBottom: '6px' }}>Conducted API testing using Postman, ensuring high reliability across diverse use cases.</li>
          </ul>
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-dot" />
        <div className="timeline-card">
          <span className="timeline-date">Jan 2023 – May 2023</span>
          <h3>Software Engineer Intern</h3>
          <p className="timeline-company">Bosch Global Software Technologies</p>
          <ul className="timeline-desc" style={{ paddingLeft: '20px', marginTop: '10px', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <li style={{ marginBottom: '6px' }}>Built a web application to publish student exam reports and rankings using Java and Spring.</li>
            <li style={{ marginBottom: '6px' }}>Implemented backend services with MySQL, improving data handling efficiency and performance.</li>
            <li style={{ marginBottom: '6px' }}>Delivered a scalable solution for managing academic data and report generation.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const Skills = () => {
  const skillGroups = [
    {
      category: "AI / GenAI",
      icon: "🧠",
      skills: [
        { name: "LLMs & Agentic AI", level: 95 },
        { name: "RAG & GraphRAG", level: 90 },
        { name: "LangChain & LangGraph", level: 90 },
        { name: "Prompt Engineering", level: 85 },
      ],
    },
    {
      category: "Backend",
      icon: "⚙️",
      skills: [
        { name: "FastAPI", level: 90 },
        { name: "Spring Boot", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "Microservices", level: 80 },
      ],
    },
    {
      category: "Languages",
      icon: "💻",
      skills: [
        { name: "Python", level: 95 },
        { name: "Java", level: 85 },
        { name: "SQL", level: 90 },
      ],
    },
    {
      category: "Databases",
      icon: "🗄️",
      skills: [
        { name: "MySQL & PostgreSQL", level: 85 },
        { name: "Neo4j", level: 80 },
        { name: "Qdrant", level: 80 },
      ],
    },
    {
      category: "Tools",
      icon: "🛠️",
      skills: [
        { name: "Git & Docker", level: 85 },
        { name: "Postman", level: 90 },
        { name: "Maven & CI/CD", level: 80 },
      ],
    },
  ];

  return (
    <div className="section-container">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.category}>
            <div className="skill-card-header">
              <span className="skill-icon">{group.icon}</span>
              <h3>{group.category}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {group.skills.map((skill) => (
                <span 
                  key={skill.name} 
                  style={{ 
                    background: 'rgba(124, 58, 237, 0.15)', 
                    color: '#a78bfa', 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: '2rem', 
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    border: '1px solid rgba(124, 58, 237, 0.3)'
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Education = () => (
  <div className="section-container">
    <h2 className="section-title">Education</h2>
    <div className="edu-grid">
      <div className="edu-card">
        <div className="edu-icon">🎓</div>
        <div className="edu-body">
          <span className="edu-date">2019 – 2023</span>
          <h3>B.Tech in Computer Science</h3>
          <p className="edu-institute">GL Bajaj Institute Of Technology & Management</p>
          <p>8.21 CGPA</p>
        </div>
      </div>
      <div className="edu-card">
        <div className="edu-icon">📜</div>
        <div className="edu-body">
          <span className="edu-date">2017 - 2018</span>
          <h3>CBSE XII</h3>
          <p className="edu-institute">Hansraj Smarak Senior Secondary School</p>
          <p>86.4 %</p>
        </div>
      </div>
      <div className="edu-card">
        <div className="edu-icon">📜</div>
        <div className="edu-body">
          <span className="edu-date">2015 - 2016</span>
          <h3>CBSE X</h3>
          <p className="edu-institute">Hansraj Smarak Senior Secondary School</p>
          <p>9.2 CGPA</p>
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://formsubmit.co/ajax/vaibhavmehra1119@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message
        }),
      });
      if (!res.ok) throw new Error("Failed to send message.");
      setSent(true);
    } catch (err) {
      setError("Failed to send message. Please try emailing directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container">
      <h2 className="section-title">Contact</h2>
      <div className="contact-wrapper">
        <div className="contact-info">
          <a className="contact-info-item" href="https://mail.google.com/mail/?view=cm&to=vaibhavmehra1119@gmail.com" target="_blank" rel="noreferrer">
            <span className="contact-info-icon">📧</span>
            <div>
              <p className="contact-info-label">Email</p>
              <p className="contact-info-value">vaibhavmehra1119@gmail.com</p>
            </div>
          </a>
          <div className="contact-info-item">
            <span className="contact-info-icon">📍</span>
            <div>
              <p className="contact-info-label">Location</p>
              <p className="contact-info-value">Ghaziabad, Uttar Pradesh, India</p>
            </div>
          </div>
          <a className="contact-info-item" href="https://linkedin.com/in/vm1119" target="_blank" rel="noreferrer">
            <span className="contact-info-icon">💼</span>
            <div>
              <p className="contact-info-label">LinkedIn</p>
              <p className="contact-info-value">linkedin.com/in/vm1119</p>
            </div>
          </a>
          <a className="contact-info-item" href="https://github.com/vaibhavmehra1119" target="_blank" rel="noreferrer">
            <span className="contact-info-icon">🐙</span>
            <div>
              <p className="contact-info-label">GitHub</p>
              <p className="contact-info-value">github.com/vaibhavmehra1119</p>
            </div>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact-success">
              <span>✅</span>
              <p>Message sent! I'll get back to you soon.</p>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  rows={5}
                  placeholder="What's on your mind?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message 🚀"}
              </button>
              {error && <p className="contact-error">{error}</p>}
            </>
          )}
        </form>
      </div>
    </div>
  );
};

const Home = () => {
  const [active, setActive] = useState("home");

  return (
    <div className="app-wrapper">
      <div className="background-glow glow-1"></div>
      <div className="background-glow glow-2"></div>
      <nav className="navbar">
        <span className="nav-brand">VM</span>
        <div className="nav-links">
          {sections.map((s) => (
            <button
              key={s}
              className={`nav-btn ${active === s ? "nav-btn-active" : ""}`}
              onClick={() => setActive(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {active === "home" && (
        <div className="home-container">
          <div className="home-content">
            <img src="./1690953926457.jpg" alt="Profile" className="profile-image" />
            <h1 className="home-title">Vaibhav Mehra</h1>
            <p className="home-role">Associate Software Engineer</p>
            <p className="home-summary">
              AI Engineer with 2+ years of experience designing and developing LLM-based Agentic AI and RAG solutions. Currently working as an Associate Software Engineer at Impetus Technologies, with hands-on expertise in building intelligent applications, integrating large language models, and creating scalable AI-driven systems. Skilled in problem-solving, software development, and delivering practical AI solutions for real-world business use cases.
            </p>
            <div className="home-actions">
              <button className="btn-primary" onClick={() => setActive("experience")}>View Experience</button>
              <button className="btn-secondary" onClick={() => setActive("skills")}>My Skills</button>
              <a href="/Vaibhav_Resume.pdf" download="Vaibhav_Resume.pdf" className="btn-secondary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Download Resume 📄</a>
            </div>
          </div>
        </div>
      )}

      {active === "experience" && <Experience />}
      {active === "skills" && <Skills />}
      {active === "education" && <Education />}
      {active === "contact" && <Contact />}
    </div>
  );
};

export default Home;
