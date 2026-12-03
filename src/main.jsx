import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const data = {
  name: 'Velpula Venkata Karthik',
  title: 'Python Developer building backend systems, AI applications, and full-stack products.',
  about:
    'Aspiring Python Developer with experience in backend APIs, AI-powered applications, and full-stack web projects. Strong foundation in Data Structures, Algorithms, Machine Learning, and problem-solving.',
  intro:
    'Skilled in Python, FastAPI, Flask, SQLAlchemy, React, TypeScript, Node.js, and MySQL. I build reliable, scalable software with a clear product focus.',
  stats: [
    { value: '91%', label: 'model accuracy' },
    { value: '300+', label: 'problems solved' },
    { value: '122', label: 'teams outperformed' },
  ],
  facts: [
    { label: 'Education', value: 'Bachelor of Technology in Computer Science and Engineering, Vignan University' },
    { label: 'Location', value: 'India' },
    { label: 'Focus', value: 'Python, AI, Full Stack' },
  ],
  education: [
    {
      degree: 'B.Tech (Computer Science and Engineering)',
      school: 'Vignan University, Guntur',
      period: '2023 - 2027',
      note: 'CGPA: 7.70',
    },
    {
      degree: 'Intermediate',
      school: 'Narayana Junior College, Vijayawada',
      period: '2023',
      note: 'Percentage: 93.4%',
    },
    {
      degree: 'Schooling',
      school: 'Holy Faith EM High School, Addanki',
      period: '2021',
      note: 'Percentage: 99.3%',
    },
  ],
  experience: [
    {
      role: 'Predictive Analytics for Student Retention',
      period: 'March 2026 - April 2026',
      company: 'AI-Based Web Application',
      bullets: [
        'Built an AI-powered full-stack application in Python to classify at-risk students using attendance, CGPA, LMS activity, and fee data.',
        'Achieved 91% classification accuracy with scikit-learn and pandas, and developed RESTful APIs with FastAPI.',
        'Implemented JWT authentication with role-based access control and designed React + TypeScript dashboards for analytics and intervention tracking.',
        'Earned Best Project award among 122 teams at the 2026 AI Smart Campus Hackathon.',
      ],
    },
    {
      role: 'QuickQuest',
      period: 'May 2026 - June 2026',
      company: 'Online Examination Portal',
      bullets: [
        'Built a full-stack exam portal using React, TypeScript, Tailwind CSS, Node.js, Express.js, and MySQL.',
        'Supported 200+ concurrent students and added auto-extracted MCQs from PDF, DOC, DOCX, PPT, and PPTX files.',
        'Implemented question shuffling, fullscreen enforcement, timed exam flow, and CI/CD deployment via Vercel and Render.',
      ],
    },
    {
      role: 'AURA Events',
      period: 'Sep 2025 - Nov 2025',
      company: 'Event Management Web Application',
      bullets: [
        'Developed a scalable full-stack application using React.js, Node.js, Express.js, and MySQL.',
        'Implemented secure authentication, booking workflows, and an admin dashboard.',
        'Built RESTful APIs and responsive UI for cross-device compatibility, with 99.9% uptime through high-availability deployment.',
      ],
    },
  ],
  skills: [
    {
      category: 'Programming',
      items: ['Python', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'Backend',
      items: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'SQLAlchemy', 'REST APIs', 'JWT Authentication'],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'HTML5', 'CSS3', 'Responsive Design'],
    },
    {
      category: 'Databases & Data',
      items: ['MySQL', 'MongoDB', 'pandas', 'NumPy', 'scikit-learn', 'Matplotlib'],
    },
    {
      category: 'Tools',
      items: ['GitHub', 'Docker', 'Postman', 'Vercel', 'Netlify', 'GitHub Actions'],
    },
  ],
  projects: [
    {
      index: '01',
      title: 'Predictive Analytics for Student Retention',
      subtitle: 'AI-Based Web Application',
      period: 'March 2026 - April 2026',
      description:
        'Built an AI-powered full-stack application in Python to classify at-risk students using attendance, CGPA, LMS activity, and fee data.',
      bullets: [
        'Achieved 91% classification accuracy with scikit-learn and pandas, and developed RESTful APIs with FastAPI.',
        'Implemented JWT authentication with role-based access control and designed React + TypeScript dashboards for analytics and intervention tracking.',
        'Earned Best Project award among 122 teams at the 2026 AI Smart Campus Hackathon.',
      ],
      tags: ['Python', 'FastAPI', 'scikit-learn', 'React', 'TypeScript'],
      demo: 'https://retention-ai-puce.vercel.app/Retention-AI',
    },
    {
      index: '02',
      title: 'QuickQuest',
      subtitle: 'Online Examination Portal',
      period: 'May 2026 - June 2026',
      description:
        'Built a full-stack exam portal using React, TypeScript, Tailwind CSS, Node.js, Express.js, and MySQL.',
      bullets: [
        'Supported 200+ concurrent students and added auto-extracted MCQs from PDF, DOC, DOCX, PPT, and PPTX files.',
        'Implemented question shuffling, fullscreen enforcement, timed exam flow, and CI/CD deployment via Vercel and Render.',
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'],
      demo: 'https://quick-quest-frontend.vercel.app',
    },
    {
      index: '03',
      title: 'AURA Events',
      subtitle: 'Event Management Web Application',
      period: 'Sep 2025 - Nov 2025',
      description:
        'Developed a scalable full-stack application using React.js, Node.js, Express.js, and MySQL.',
      bullets: [
        'Implemented secure authentication, booking workflows, and an admin dashboard.',
        'Built RESTful APIs and responsive UI for cross-device compatibility, with 99.9% uptime through high-availability deployment.',
      ],
      tags: ['React.js', 'Express.js', 'MySQL', 'Node.js'],
      demo: 'https://capable-marigold-9a0699.netlify.app',
    },
  ],
  certifications: [
    'AWS Cloud Practitioner Essentials - Amazon Web Services (April 2026)',
    'Generative AI - Google Cloud',
    'Python Developer Certification - Infosys Springboard',
    'Public Speaking - NPTEL, IIT Roorkee (Jul-Oct 2025)',
  ],
  achievements: [
    'Earned the Best Project award among 122 teams at the 2026 AI Smart Campus Hackathon.',
    'Solved 300+ problems on LeetCode, CodeChef, and GeeksforGeeks.',
  ],
  links: {
    github: 'https://github.com/Karthik-velpula',
    linkedin: 'https://www.linkedin.com/in/venkatakarthikvelpula/',
    email: 'mr.karthikvelpula@gmail.com',
    phone: '+91 91339 10289',
  },
};

function App() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Home">
          <span className="brand-mark">KV</span>
          <span className="brand-text">Karthik</span>
        </a>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#resume">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero reveal" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Python Developer | Backend, AI, and Full Stack</p>
            <h1>
              <span className="hero-name">{data.name}</span>
            </h1>
            <p className="hero-role">{data.title}</p>
            <p className="lede">{data.intro}</p>
            <div className="hero-badges">
              <span>Backend APIs</span>
              <span>AI Workflows</span>
              <span>Full-Stack Delivery</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Contact me
              </a>
              <a className="button button-secondary" href="/Karthi%20Resume%20(1).pdf" target="_blank" rel="noreferrer">
                View Resume
              </a>
            </div>
            <div className="hero-links">
              <a href={data.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={data.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${data.links.email}`}>Email</a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="hero-card">
              <div className="profile-chip">
                <div>
                  <strong>Velpula Venkata Karthik</strong>
                  <span>Python Developer • Full Stack</span>
                </div>
              </div>
              <p>
                Building backend systems, AI applications, and full-stack products.
              </p>
              <div className="mini-stats">
                {data.stats.slice(0, 2).map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="section reveal" id="about">
          <div className="section-heading section-heading-accent">
            <p>About</p>
            <h2>Focused on Python, AI, and full-stack product development.</h2>
          </div>
          <div className="about-grid">
            <p>{data.about}</p>
            <p>
              I enjoy building practical products with a clear user flow, robust backend logic, and
              clean responsive interfaces. My work combines machine learning, APIs, authentication,
              and polished frontend delivery.
            </p>
            <ul className="facts">
              {data.facts.map((fact) => (
                <li key={fact.label}>
                  <span>{fact.label}</span> {fact.value}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section reveal" id="education">
          <div className="section-heading section-heading-accent">
            <p>Education</p>
            <h2>Academic background.</h2>
          </div>
          <div className="education-grid">
            {data.education.map((item) => (
              <article className="education-card" key={`${item.school}-${item.period}`}>
                <div className="resume-meta">
                  <span>{item.degree}</span>
                  <span>{item.period}</span>
                </div>
                <h3>{item.school}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="skills">
          <div className="section-heading section-heading-accent">
            <p>Skills</p>
            <h2>Technical skills and tools.</h2>
          </div>
          <div className="skills-panel">
            <div className="skills-grid">
              {data.skills.map((group) => (
                <article className="skills-card" key={group.category}>
                  <h3>{group.category}</h3>
                  <div className="skill-tags skill-tags-large">
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal" id="projects">
          <div className="section-heading section-heading-accent">
            <p>Projects</p>
            <h2>Selected applications and project experience.</h2>
          </div>
          <div className="projects-grid">
            {data.projects.map((project) => (
              <article className="project-card" key={project.index}>
                <span className="project-index">{project.index}</span>
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-period">{project.period}</p>
                <p>{project.description}</p>
                <ul className="project-bullets">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="certifications">
          <div className="section-heading section-heading-accent">
            <p>Certifications</p>
            <h2>Professional learning and credentials.</h2>
          </div>
          <div className="stack-list">
            {data.certifications.map((item) => (
              <article className="stack-card" key={item}>
                {item}
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="achievements">
          <div className="section-heading section-heading-accent">
            <p>Achievements</p>
            <h2>Results that stand out.</h2>
          </div>
          <div className="stack-list">
            {data.achievements.map((item) => (
              <article className="stack-card" key={item}>
                {item}
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section reveal" id="contact">
          <div className="section-heading section-heading-accent">
            <p>Contact</p>
            <h2>Let’s build something useful and scalable.</h2>
          </div>
          <div className="contact-grid">
            <a className="contact-card" href={`mailto:${data.links.email}`}>
              <span className="contact-label">Email</span>
              <strong>{data.links.email}</strong>
              <span className="contact-meta">Best for direct communication</span>
            </a>
            <a className="contact-card" href={`tel:${data.links.phone.replace(/\s+/g, '')}`}>
              <span className="contact-label">Phone</span>
              <strong>{data.links.phone}</strong>
              <span className="contact-meta">For quick calls and follow-ups</span>
            </a>
            <a className="contact-card" href={data.links.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-label">LinkedIn</span>
              <strong>venkatakarthikvelpula</strong>
              <span className="contact-meta">Professional profile and updates</span>
            </a>
            <a className="contact-card" href={data.links.github} target="_blank" rel="noreferrer">
              <span className="contact-label">GitHub</span>
              <strong>Karthik-velpula</strong>
              <span className="contact-meta">Code, projects, and repositories</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
