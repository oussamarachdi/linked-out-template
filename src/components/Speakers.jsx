import { speakers } from "../data/content";

function SectionLabel({ tag, title, sub }) {
  return (
    <div className="reveal" style={{ marginBottom: 48, textAlign: "center" }}>
      <div style={{
        fontSize: 11,
        fontWeight: 600,
        color: "var(--teal)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        marginBottom: 12,
      }}>{tag}</div>
      <h2 style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(28px, 4vw, 42px)",
        fontWeight: 800,
        letterSpacing: "-1.5px",
        marginBottom: 12,
        lineHeight: 1.1,
      }}>{title}</h2>
      {sub && <p style={{ color: "var(--text-muted)", fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>{sub}</p>}
    </div>
  );
}

export { SectionLabel };

export default function Speakers() {
  return (
    <section id="speakers" style={{ padding: "96px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <SectionLabel
        tag="Our Speakers"
        title="Voices shaping global careers"
        sub="Industry leaders sharing real stories from the frontlines of international work."
      />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 20,
      }}>
        {speakers.map((s, i) => (
          <div
            key={s.id}
            className={`reveal reveal-delay-${i + 1}`}
            style={{
              background: "var(--bg-card)",
              border: "0.5px solid var(--border)",
              borderRadius: 16,
              padding: "28px 24px",
              cursor: "default",
              transition: "border-color 0.3s, transform 0.3s",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(0,176,155,0.5)";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Accent top bar */}
            <div style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: 3,
              background: s.color,
              opacity: 0.8,
            }} />

            {/* Avatar */}
            <div style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: `${s.color}22`,
              border: `1.5px solid ${s.color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              color: s.color,
              marginBottom: 16,
            }}>{s.avatar}</div>

            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>
              {s.flag} {s.country}
            </div>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 700,
              marginBottom: 4,
              letterSpacing: "-0.3px",
            }}>{s.name}</h3>
            <p style={{ fontSize: 13, color: "var(--teal)", fontWeight: 500, marginBottom: 4 }}>{s.role}</p>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16 }}>{s.company}</p>

            <div style={{
              background: "var(--bg2)",
              border: "0.5px solid var(--border-subtle)",
              borderRadius: 8,
              padding: "10px 14px",
            }}>
              <p style={{
                fontSize: 12,
                color: "var(--text-muted)",
                lineHeight: 1.5,
                fontStyle: "italic",
              }}>"{s.topic}"</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
