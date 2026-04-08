import { useState } from "react";
import { agenda } from "../data/content";
import { SectionLabel } from "./Speakers";

const TYPE_COLORS = {
  keynote:  { bg: "rgba(0,176,155,0.12)", color: "var(--teal-bright)", label: "Keynote"  },
  talk:     { bg: "rgba(0,176,155,0.08)", color: "var(--teal)",        label: "Talk"     },
  workshop: { bg: "rgba(186,117,23,0.12)",color: "#EF9F27",            label: "Workshop" },
  panel:    { bg: "rgba(127,119,221,0.12)",color: "#AFA9EC",           label: "Panel"    },
  break:    { bg: "rgba(255,255,255,0.04)",color: "var(--text-muted)", label: "Break"    },
};

export default function Agenda() {
  const [activeDay, setActiveDay] = useState(0);
  const day = agenda[activeDay];

  return (
    <section id="agenda" style={{
      padding: "96px 24px",
      background: "linear-gradient(180deg, var(--bg) 0%, var(--bg2) 50%, var(--bg) 100%)",
    }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel
          tag="Agenda"
          title="Two days, endless possibilities"
          sub="Carefully crafted to maximize your learning, networking, and opportunities."
        />

        {/* Day tabs */}
        <div className="reveal" style={{
          display: "flex",
          gap: 8,
          justifyContent: "center",
          marginBottom: 40,
          background: "var(--bg-card)",
          border: "0.5px solid var(--border)",
          borderRadius: 12,
          padding: 6,
          width: "fit-content",
          margin: "0 auto 40px",
        }}>
          {agenda.map((d, i) => (
            <button
              key={d.day}
              onClick={() => setActiveDay(i)}
              style={{
                background: activeDay === i ? "var(--teal)" : "transparent",
                color: activeDay === i ? "#fff" : "var(--text-muted)",
                border: "none",
                padding: "10px 28px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: "var(--font-display)",
                cursor: "pointer",
                transition: "all 0.25s",
                letterSpacing: "-0.2px",
              }}
            >
              {d.day}
              <span style={{ display: "block", fontSize: 11, fontWeight: 400, opacity: 0.8 }}>{d.date}</span>
            </button>
          ))}
        </div>

        {/* Events list */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute",
            left: 68,
            top: 0,
            bottom: 0,
            width: 0.5,
            background: "var(--border)",
          }} />

          {day.events.map((ev, i) => {
            const t = TYPE_COLORS[ev.type] || TYPE_COLORS.break;
            return (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 4) + 1}`}
                style={{
                  display: "flex",
                  gap: 24,
                  alignItems: "flex-start",
                  marginBottom: 16,
                  position: "relative",
                }}
              >
                {/* Time */}
                <div style={{
                  minWidth: 52,
                  textAlign: "right",
                  fontSize: 12,
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  paddingTop: 14,
                  fontVariantNumeric: "tabular-nums",
                }}>{ev.time}</div>

                {/* Dot */}
                <div style={{
                  position: "relative",
                  zIndex: 1,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: t.color,
                  border: `2px solid var(--bg)`,
                  marginTop: 16,
                  flexShrink: 0,
                }} />

                {/* Card */}
                <div style={{
                  flex: 1,
                  background: "var(--bg-card)",
                  border: "0.5px solid var(--border)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(0,176,155,0.35)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                >
                  <span style={{
                    fontSize: 15,
                    fontWeight: 500,
                    fontFamily: "var(--font-body)",
                  }}>{ev.title}</span>
                  <span style={{
                    background: t.bg,
                    color: t.color,
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: 20,
                    whiteSpace: "nowrap",
                    letterSpacing: "0.04em",
                  }}>{t.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
