import { useState } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

const FIELDS = [
  { id: "firstName",   label: "First Name",         type: "text",   placeholder: "Mariam",           half: true  },
  { id: "lastName",    label: "Last Name",           type: "text",   placeholder: "Chedly",           half: true  },
  { id: "email",       label: "Email Address",       type: "email",  placeholder: "you@example.com",  half: false },
  { id: "phone",       label: "Phone Number",        type: "tel",    placeholder: "+216 XX XXX XXX",  half: true  },
  { id: "country",     label: "Country",             type: "text",   placeholder: "Tunisia",          half: true  },
  { id: "university",  label: "University / Company",type: "text",   placeholder: "Your institution", half: false },
];

const INTERESTS = ["Marketing", "Technology", "Business", "Design", "NGO/Volunteer", "Entrepreneurship", "Finance", "Engineering"];
const EXPERIENCE = ["No experience", "1–2 years", "3–5 years", "5+ years"];

export default function Register() {
  useReveal();
  const [form, setForm] = useState({});
  const [interests, setInterests] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (id, val) => setForm(f => ({ ...f, [id]: val }));

  const toggleInterest = (tag) =>
    setInterests(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputStyle = (id) => ({
    width: "100%",
    background: "var(--bg2)",
    border: `0.5px solid ${focusedField === id ? "var(--teal)" : "var(--border)"}`,
    borderRadius: 10,
    padding: "12px 16px",
    color: "#fff",
    fontSize: 15,
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  });

  if (submitted) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        flexDirection: "column",
        textAlign: "center",
        gap: 16,
      }}>
        <div style={{
          width: 80, height: 80,
          borderRadius: "50%",
          background: "rgba(0,176,155,0.12)",
          border: "1.5px solid var(--teal)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36,
          marginBottom: 8,
          animation: "fadeUp 0.5s ease",
        }}>✓</div>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: 36,
          fontWeight: 800,
          letterSpacing: "-1px",
          animation: "fadeUp 0.6s ease 0.1s both",
        }}>You're in! 🎉</h1>
        <p style={{
          color: "var(--text-muted)",
          fontSize: 17,
          maxWidth: 420,
          lineHeight: 1.6,
          animation: "fadeUp 0.6s ease 0.2s both",
        }}>
          Your application has been received. We'll send a confirmation to your email shortly. See you on May 14!
        </p>
        <Link to="/" style={{ marginTop: 16, animation: "fadeUp 0.6s ease 0.3s both", display: "block" }}>
          <button style={{
            background: "var(--teal)", color: "#fff", border: "none",
            padding: "12px 28px", borderRadius: 10, fontSize: 15,
            fontWeight: 600, fontFamily: "var(--font-display)", cursor: "pointer",
          }}>← Back to home</button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Mini navbar */}
      <div style={{
        padding: "0 32px",
        borderBottom: "0.5px solid var(--border)",
        height: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(8,12,12,0.95)",
        backdropFilter: "blur(16px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800 }}>
            Linked<span style={{ color: "var(--teal)" }}>Out</span>
          </span>
        </Link>
        <Link to="/" style={{ textDecoration: "none", fontSize: 14, color: "var(--text-muted)" }}>
          ← Back to event
        </Link>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "60px 24px 96px" }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(0,176,155,0.1)", border: "0.5px solid rgba(0,176,155,0.35)",
            borderRadius: 100, padding: "6px 16px", marginBottom: 20,
            fontSize: 12, fontWeight: 500, color: "var(--teal-bright)", letterSpacing: "0.06em",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", display: "inline-block" }} />
            FREE REGISTRATION · MAY 14–15, 2025
          </div>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-2px",
            marginBottom: 12,
            lineHeight: 1.1,
          }}>
            Apply for <span style={{ color: "var(--teal)" }}>Linked Out</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 16, lineHeight: 1.6 }}>
            Fill in the form below to secure your spot. Takes less than 3 minutes.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="reveal" style={{
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            borderRadius: 20,
            padding: "36px 32px",
            marginBottom: 16,
          }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 24, letterSpacing: "-0.3px" }}>
              Personal Information
            </h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {FIELDS.map(f => (
                <div key={f.id} style={{ width: f.half ? "calc(50% - 8px)" : "100%", minWidth: 200 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#ccc" }}>
                    {f.label} <span style={{ color: "var(--teal)" }}>*</span>
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    required
                    style={inputStyle(f.id)}
                    onFocus={() => setFocusedField(f.id)}
                    onBlur={() => setFocusedField(null)}
                    onChange={e => handleChange(f.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="reveal" style={{
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            borderRadius: 20,
            padding: "36px 32px",
            marginBottom: 16,
          }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.3px" }}>
              Areas of Interest
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 20 }}>Select all that apply</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {INTERESTS.map(tag => {
                const active = interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    style={{
                      background: active ? "rgba(0,176,155,0.15)" : "var(--bg2)",
                      color: active ? "var(--teal-bright)" : "var(--text-muted)",
                      border: `0.5px solid ${active ? "rgba(0,176,155,0.5)" : "var(--border)"}`,
                      padding: "8px 18px",
                      borderRadius: 100,
                      fontSize: 14,
                      fontFamily: "var(--font-body)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontWeight: active ? 500 : 400,
                    }}
                  >{tag}</button>
                );
              })}
            </div>
          </div>

          {/* Experience */}
          <div className="reveal" style={{
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            borderRadius: 20,
            padding: "36px 32px",
            marginBottom: 24,
          }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 20, letterSpacing: "-0.3px" }}>
              Professional Experience
            </h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {EXPERIENCE.map(exp => {
                const active = form.experience === exp;
                return (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => handleChange("experience", exp)}
                    style={{
                      background: active ? "var(--teal)" : "var(--bg2)",
                      color: active ? "#fff" : "var(--text-muted)",
                      border: `0.5px solid ${active ? "var(--teal)" : "var(--border)"}`,
                      padding: "10px 22px",
                      borderRadius: 10,
                      fontSize: 14,
                      fontFamily: "var(--font-body)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontWeight: active ? 600 : 400,
                    }}
                  >{exp}</button>
                );
              })}
            </div>

            {/* Motivation */}
            <div style={{ marginTop: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#ccc" }}>
                Why do you want to attend? <span style={{ color: "var(--teal)" }}>*</span>
              </label>
              <textarea
                placeholder="Tell us about your goals and what you hope to gain from Linked Out..."
                required
                rows={4}
                style={{
                  ...inputStyle("motivation"),
                  resize: "vertical",
                  lineHeight: 1.6,
                }}
                onFocus={() => setFocusedField("motivation")}
                onBlur={() => setFocusedField(null)}
                onChange={e => handleChange("motivation", e.target.value)}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="reveal" style={{ textAlign: "center" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "var(--teal-dark)" : "var(--teal)",
                color: "#fff",
                border: "none",
                padding: "16px 48px",
                borderRadius: 12,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                letterSpacing: "-0.3px",
              }}
              onMouseEnter={e => !loading && (e.target.style.transform = "translateY(-2px)")}
              onMouseLeave={e => (e.target.style.transform = "translateY(0)")}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 16, height: 16,
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.7s linear infinite",
                  }} />
                  Submitting...
                </>
              ) : "Submit Application →"}
            </button>
            <p style={{ fontSize: 13, color: "var(--text-faint)", marginTop: 12 }}>
              Free event · No credit card required · Instant confirmation
            </p>
          </div>
        </form>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
