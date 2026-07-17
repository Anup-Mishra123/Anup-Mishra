import { useEffect, useRef } from "react";

const NAV_ITEMS = [
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const LAYERS = [
  { dim: "04", tag: "LAYER 04 — CLIENT", name: "React.js / Next.js", desc: "Responsive, dynamic interfaces — TypeScript, Tailwind CSS, Bootstrap" },
  { dim: "03", tag: "LAYER 03 — SERVER", name: "Node.js / Express.js / NestJS", desc: "RESTful APIs, request handling, application logic" },
  { dim: "02", tag: "LAYER 02 — DATA", name: "MongoDB / MySQL", desc: "Schema design, persistence, query performance" },
  { dim: "01", tag: "LAYER 01 — SHIP", name: "Vercel / GitHub", desc: "Version control, CI, deployment" },
];

const PROJECTS = [
  {
    name: "UPSRTC Digital Ticket Booking",
    status: "Deployed",
    desc: "A ticketless travel management platform inspired by Uttar Pradesh State Road Transport Corporation's system — built to simplify ticket booking and verification with a full-stack architecture and RESTful APIs handling user requests, ticket data, and server communication.",
    stack: ["JavaScript", "React.js", "Node.js", "MongoDB", "REST API"],
    link: "https://ticketlessbus.vercel.app/",
    linkLabel: "View live — ticketlessbus.vercel.app",
  },
  {
    name: "Netflix Clone",
    status: "In progress",
    desc: "A full-stack recreation of Netflix's interface and core features — dynamic, responsive UI components integrated with backend APIs to deliver a streaming-platform-like experience.",
    stack: ["JavaScript", "React.js", "Node.js", "MongoDB", "REST API"],
    link: null,
    linkLabel: null,
  },
];

const SKILL_GROUPS = [
  { label: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Bootstrap"] },
  { label: "Backend", items: ["Node.js", "Express.js", "NestJS", "RESTful APIs"] },
  { label: "Data & Cloud", items: ["MongoDB", "MySQL", "Vercel", "GitHub"] },
  { label: "Languages & Practice", items: ["JavaScript", "Java", "Team leadership", "Problem solving"] },
];

const CERTS = [
  "JEE Mains — qualified, 82.13 percentile",
  "Cyber Security — Skill India Digital Hub",
  "Advanced Financial Skills — Skill India Digital Hub",
  "Web Development (HTML/CSS/JS, Frontend & Backend) — Softpro India",
];

export default function App() {
  const sectionRefs = useRef({});
  const linkRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkRefs.current[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            Object.values(linkRefs.current).forEach((l) => l && l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header>
        <nav className="wrap">
          <div className="logo">AM<span>/</span>SHEET-01</div>
          <div className="navlinks">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} ref={(el) => (linkRefs.current[item.id] = el)}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section className="hero" id="stack" ref={(el) => (sectionRefs.current.stack = el)}>
        <div className="wrap">
          <div className="hero-top">
            <div>
              <div className="eyebrow">Cross-section — full-stack build</div>
              <h1 className="hero-title">
                Anup Mishra
                <br />
                <span className="accent">Full-Stack</span> Engineer
              </h1>
              <p className="hero-sub">
                CS engineering student and MERN developer building complete, working products end to end — from schema to server to screen.
              </p>
            </div>
            <div className="hero-meta">
              Noida, Uttar Pradesh, India
              <br />
              <a href="mailto:anuptamkuhiroad@gmail.com">anuptamkuhiroad@gmail.com</a>
              <br />
              <a href="https://github.com/Anup-Mishra123" target="_blank" rel="noopener noreferrer">
                github/Anup-Mishra123
              </a>
              <br />
              <a href="https://linkedin.com/in/iamanup-mishra" target="_blank" rel="noopener noreferrer">
                linkedin/iamanup-mishra
              </a>
            </div>
          </div>

          <div className="stack">
            {LAYERS.map((layer) => (
              <div className="layer" key={layer.dim}>
                <div className="tag">{layer.tag}</div>
                <div>
                  <div className="name">{layer.name}</div>
                  <div className="desc">{layer.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="titleblock">
            <div className="cell"><div className="k">Drawn by</div><div className="v">A. Mishra</div></div>
            <div className="cell"><div className="k">Discipline</div><div className="v">MERN Stack</div></div>
            <div className="cell"><div className="k">Status</div><div className="v">In progress — B.Tech '27</div></div>
            <div className="cell"><div className="k">Revision</div><div className="v">2026.07</div></div>
          </div>
        </div>
      </section>

      <section id="work" ref={(el) => (sectionRefs.current.work = el)}>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Sheet 02 — Selected work</div>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="sheets">
            {PROJECTS.map((p) => (
              <div className="sheet" key={p.name}>
                <div className="sheet-head">
                  <div className="sheet-name">{p.name}</div>
                  <div className="sheet-status">{p.status}</div>
                </div>
                <p className="sheet-desc">{p.desc}</p>
                <div className="sheet-stack">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
                {p.link && (
                  <a className="sheet-link" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Sheet 03 — Toolset</div>
            <h2 className="section-title">Skills</h2>
          </div>
          <div className="skill-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-group" key={group.label}>
                <div className="k-label">{group.label}</div>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" ref={(el) => (sectionRefs.current.about = el)}>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Sheet 04 — Background</div>
            <h2 className="section-title">About</h2>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a Computer Science and Engineering student building full-stack products with the MERN stack — from database schema through to the interface someone actually clicks on. I like owning the whole slice: designing the API, wiring up the data layer, and shipping a UI that holds up under real use.
              </p>
              <p>
                Outside coursework, I've worked through certifications in cybersecurity and financial literacy, and completed hands-on web development training covering the full path from HTML and CSS to backend logic — the same end-to-end instinct that shows up in how I build projects.
              </p>
            </div>
            <div>
              <div className="edu-card">
                <div className="school">Accurate Institute of Management and Technology</div>
                <div className="meta">
                  B.Tech, Computer Science and Engineering
                  <br />
                  Greater Noida, Uttar Pradesh
                  <br />
                  Aug 2023 — May 2027 · CGPA 7.2/10
                </div>
              </div>
              <div className="cert-list">
                <div className="k-label">Certifications & exams</div>
                <ul>
                  {CERTS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact" style={{ borderBottom: "none" }} ref={(el) => (sectionRefs.current.contact = el)}>
        <div className="wrap">
          <div className="eyebrow">Sheet 05 — Get in touch</div>
          <h2 className="contact-title">
            Building something?
            <br />
            <span className="accent">Let's ship it together.</span>
          </h2>
          <div className="contact-row">
            <a className="btn solid" href="mailto:anuptamkuhiroad@gmail.com">Email me</a>
            <a className="btn ghost" href="https://github.com/Anup-Mishra123" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn ghost" href="https://linkedin.com/in/iamanup-mishra" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer>© 2026 Anup Mishra — drawn to scale, revised often</footer>
    </>
  );
}
