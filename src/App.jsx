import { useState } from "react";

const COLORS = {
  bg: "#FAFAF8",
  surface: "#FFFFFF",
  text: "#1a1a1a",
  muted: "#6b6b6b",
  hint: "#9a9a9a",
  accent: "#0F6E56",
  accentLight: "#E1F5EE",
  border: "#e8e8e4",
  tag: "#F1EFE8",
};

const PROJECTS = [
  {
    title: "Nestlé Argentina — Backoffice de beneficios",
    role: "Frontend Developer",
    description:
      "Sistema full-stack que automatiza la validación de beneficios por compra de máquinas Nespresso y Dolce Gusto. Reemplaza un proceso manual del SAC con un pipeline de OCR + IA, detección de fraude y distribución automática de códigos de descuento.",
    tags: ["React", "Node.js", "Firebase", "Redis", "Docker", "Google Vision OCR"],
    highlight: "Proyecto real con cliente corporativo",
    demo: null,
    repo: null,
    private: true,
  },
  {
    title: "Crypto Tracker",
    role: "Frontend Developer",
    description:
      "Dashboard de criptomonedas en tiempo real con precios, gráficos históricos (24h, 7d, 30d, 90d), stats globales del mercado y buscador. Datos de CoinGecko API con auto-refresh cada 60 segundos.",
    tags: ["React", "TypeScript", "Recharts", "CoinGecko API", "Vite"],
    highlight: null,
    demo: "https://crypto-tracker-guido-verde.vercel.app",
    repo: "https://github.com/verde-guido-agustin/crypto-tracker",
    private: false,
  },
  {
    title: "GitHub Analyzer",
    role: "Frontend Developer",
    description:
      "Herramienta para analizar perfiles de GitHub: repos destacados ordenados por estrellas, gráfico de lenguajes más usados y estadísticas del usuario. Cualquier recruiter puede buscar su propio perfil.",
    tags: ["React", "TypeScript", "Recharts", "GitHub API", "Vite"],
    highlight: null,
    demo: "https://github-analyzer-guido-verde.vercel.app",
    repo: "https://github.com/verde-guido-agustin/github-analyzer",
    private: false,
  },
];

const SKILLS = [
  { category: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML/CSS", "React Router"] },
  { category: "Backend", items: ["Node.js", "Express", "Firebase", "Redis", "SQL Server"] },
  { category: "Lenguajes", items: ["JavaScript", "TypeScript", "Python", "C", "C++"] },
  { category: "Datos", items: ["Power BI", "SQL Server"] },
  { category: "Herramientas", items: ["Git", "Docker", "Vite", "Postman"] },
  { category: "En aprendizaje", items: ["Next.js", "Testing", "Tailwind"] },
];

export default function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>

      <nav style={{
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(250,250,248,0.92)", backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56,
      }}>
        <span style={{ fontWeight: 600, fontSize: 15, color: COLORS.text, letterSpacing: "-0.02em" }}>
          guido verde
        </span>
        <div style={{ display: "flex", gap: 28 }}>
          {["proyectos", "skills", "contacto"].map((s) => (
            <a key={s} href={`#${s}`} style={{ fontSize: 13, color: COLORS.muted, textDecoration: "none" }}>
              {s}
            </a>
          ))}
        </div>
      </nav>

      <header style={{ maxWidth: 720, margin: "0 auto", padding: "5rem 2rem 4rem" }}>
        <div style={{
          display: "inline-block", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
          color: COLORS.accent, background: COLORS.accentLight, padding: "4px 12px", borderRadius: 20,
          marginBottom: 20, textTransform: "uppercase",
        }}>
          Disponible para trabajar
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 600, color: COLORS.text, lineHeight: 1.15, letterSpacing: "-0.03em", margin: "0 0 16px" }}>
          Frontend developer<br />
          <span style={{ color: COLORS.muted }}>basado en Buenos Aires</span>
        </h1>
        <p style={{ fontSize: 17, color: COLORS.muted, lineHeight: 1.65, maxWidth: 520, margin: 0 }}>
          Desarrollador graduado de ORT Argentina con experiencia en proyectos
          reales. Desarrollé un sistema de backoffice para Nestlé Argentina
          y manejo un stack que va desde React y Node.js hasta Python, SQL Server y Power BI.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <a href="#contacto" style={{ fontSize: 14, fontWeight: 500, color: "#fff", background: COLORS.accent, padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>
            Contactame
          </a>
          <a href="#proyectos" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, background: COLORS.surface, border: `1px solid ${COLORS.border}`, padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>
            Ver proyectos
          </a>
        </div>
      </header>

      <section id="proyectos" style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 2rem 4rem" }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", color: COLORS.hint, textTransform: "uppercase", marginBottom: 24 }}>
          Proyectos destacados
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              style={{
                background: COLORS.surface, borderRadius: 12,
                border: i === 0 ? `2px solid ${COLORS.accent}` : `1px solid ${COLORS.border}`,
                padding: "1.5rem",
                boxShadow: hoveredProject === i ? "0 2px 12px rgba(0,0,0,0.06)" : "none",
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: COLORS.text, margin: "0 0 4px", letterSpacing: "-0.01em" }}>{p.title}</h3>
                  <span style={{ fontSize: 13, color: COLORS.hint }}>{p.role}</span>
                </div>
                {p.highlight && (
                  <span style={{ fontSize: 11, fontWeight: 500, color: COLORS.accent, background: COLORS.accentLight, padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap", flexShrink: 0 }}>
                    {p.highlight}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.6, margin: "12px 0" }}>{p.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                {p.tags.map((t) => (
                  <span key={t} style={{ fontSize: 12, color: COLORS.muted, background: COLORS.tag, padding: "3px 10px", borderRadius: 6 }}>{t}</span>
                ))}
              </div>
              {p.private ? (
                <p style={{ fontSize: 13, color: COLORS.hint, margin: 0, fontStyle: "italic" }}>
                  Proyecto privado — código disponible para mostrar en entrevista
                </p>
              ) : (
                <div style={{ display: "flex", gap: 16 }}>
                  <a href={p.demo} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 500, color: COLORS.accent, textDecoration: "none" }}>Demo en vivo ↗</a>
                  <a href={p.repo} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 500, color: COLORS.muted, textDecoration: "none" }}>Código fuente ↗</a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="skills" style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 2rem 4rem" }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", color: COLORS.hint, textTransform: "uppercase", marginBottom: 24 }}>
          Stack técnico
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
          {SKILLS.map((s) => (
            <div key={s.category} style={{ background: COLORS.surface, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: "1.25rem" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 10 }}>{s.category}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {s.items.map((item) => (
                  <span key={item} style={{ fontSize: 13, color: COLORS.muted }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 2rem 5rem" }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", color: COLORS.hint, textTransform: "uppercase", marginBottom: 24 }}>
          Contacto
        </div>
        <div style={{ background: COLORS.surface, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: "2rem", textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 600, color: COLORS.text, margin: "0 0 8px", letterSpacing: "-0.02em" }}>¿Trabajamos juntos?</h2>
          <p style={{ fontSize: 14, color: COLORS.muted, margin: "0 0 24px", lineHeight: 1.6 }}>
            Estoy buscando mi primer rol profesional como desarrollador.<br />
            Si tenés una oportunidad, escribime.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <a href="https://mail.google.com/mail/?view=cm&to=guidoaverde@gmail.com" style={{ fontSize: 14, fontWeight: 500, color: "#fff", background: COLORS.accent, padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>✉ Email</a>
            <a href="https://www.linkedin.com/in/guidoaverde/" target="_blank" rel="noreferrer" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, background: COLORS.surface, border: `1px solid ${COLORS.border}`, padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>LinkedIn</a>
            <a href="https://github.com/verde-guido-agustin" target="_blank" rel="noreferrer" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, background: COLORS.surface, border: `1px solid ${COLORS.border}`, padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>GitHub</a>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "1.5rem 2rem", textAlign: "center", fontSize: 12, color: COLORS.hint }}>
        Guido Verde — Buenos Aires, 2026
      </footer>
    </div>
  );
}
