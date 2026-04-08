import { team } from "../data/content";
import { SectionLabel } from "./Speakers";

const AVATAR_COLORS = [
  "#00B09B", "#007A6E", "#00D4B8", "#005F55", "#1D9E75", "#0F6E56",
];

export default function Team() {
  return (
    <section id="team" style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SectionLabel
          tag="Organizing Team"
          title="The people behind Linked Out"
          sub="A passionate team of AIESEC members making it all happen."
        />

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}>
          {team.map((member, i) => {
            const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
            return (
              <div
                key={member.id}
                className={`reveal reveal-delay-${(i % 3) + 1}`}
                style={{
                  background: "var(--bg-card)",
                  border: "0.5px solid var(--border)",
                  borderRadius: 14,
                  padding: "24px 20px",
                  textAlign: "center",
                  transition: "border-color 0.25s, transform 0.25s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "rgba(0,176,155,0.45)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: `${color}22`,
                  border: `1.5px solid ${color}55`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 20,
                  color: color,
                  margin: "0 auto 14px",
                }}>{member.avatar}</div>

                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>
                  {member.flag} {member.country}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 4,
                  letterSpacing: "-0.2px",
                }}>{member.name}</h3>
                <p style={{
                  fontSize: 13,
                  color: "var(--teal)",
                  fontWeight: 500,
                }}>{member.role}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
