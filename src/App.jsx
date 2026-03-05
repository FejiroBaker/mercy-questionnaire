import { useState, useEffect } from "react";

const QUESTIONS = [
  {
    id: "q1", section: "A", label: "1. Gender",
    type: "radio", options: ["Male", "Female"]
  },
  {
    id: "q2", section: "A", label: "2. Age Bracket",
    type: "radio", options: ["18-25 years", "26-35 years", "36-45 years", "46 years and above"]
  },
  {
    id: "q3", section: "A", label: "3. Department/Unit",
    type: "radio", options: ["Master control room", "Live TV studio", "Live radio studio", "Transmitter section", "Photo section", "Admin section", "Volunteers"]
  },
  {
    id: "q4", section: "A", label: "4. Years of experience in the media industry",
    type: "radio", options: ["0-2 years", "3-5 years", "6-10 years", "10 years and above"]
  },
  {
    id: "q5a", section: "B", label: "5a. Heavy reliance on advertising revenue is a financial risk.",
    type: "likert"
  },
  {
    id: "q5b", section: "B", label: "5b. High operational costs (electricity, equipment maintenance) strain the budget.",
    type: "likert"
  },
  {
    id: "q5c", section: "B", label: "5c. The current economic climate in Nigeria makes it difficult to secure patronage from advertisers.",
    type: "likert"
  },
  {
    id: "q6a", section: "B", label: "6a. Broadcast transmission equipment",
    type: "rating", options: ["Excellent", "Good", "Fair", "Poor", "Very Poor"]
  },
  {
    id: "q6b", section: "B", label: "6b. Studio recording and production facilities",
    type: "rating", options: ["Excellent", "Good", "Fair", "Poor", "Very Poor"]
  },
  {
    id: "q6c", section: "B", label: "6c. Internet connectivity and IT infrastructure",
    type: "rating", options: ["Excellent", "Good", "Fair", "Poor", "Very Poor"]
  },
  {
    id: "q7", section: "B", label: "7. Regulations from the NBC pose a significant operational challenge.",
    type: "likert"
  },
  {
    id: "q8", section: "C", label: "8. Digital platforms Excel FM currently utilizes (select all that apply)",
    type: "checkbox", options: ["Live online streaming of our broadcast", "Podcasts of our programs", "Active social media presence (Instagram, Facebook, X/Twitter)", "A functional and updated website", "None of the above"]
  },
  {
    id: "q9", section: "C", label: "9. Level of digital skills (social media, content creation) among staff at Excel FM",
    type: "radio", options: ["Very High", "High", "Average", "Low", "Very Low"]
  },
  {
    id: "q10", section: "C", label: "10. Biggest challenge in engaging the youth audience in Port Harcourt today",
    type: "radio", options: [
      "Our content is not relevant to their interests.",
      "They prefer international content and online platforms.",
      "We lack the digital tools to reach them effectively.",
      "There is not enough budget to create content that appeals to them."
    ]
  },
  {
    id: "q11a", section: "D", label: "11a. The station struggles to retain its best and most creative staff.",
    type: "likert"
  },
  {
    id: "q11b", section: "D", label: "11b. There is a lack of staff with multi-skills (e.g., a presenter who can also edit digital content).",
    type: "likert"
  },
  {
    id: "q11c", section: "D", label: "11c. The station invests adequately in staff training and capacity building.",
    type: "likert"
  },
  {
    id: "q12", section: "D", label: "12. Content type with greatest prospect for growing Excel FM's audience",
    type: "radio", options: [
      "Local news and investigative journalism",
      "Music and entertainment",
      "Interactive talk shows on social issues (health, entrepreneurship, etc.)",
      "Coverage of the local tech and business ecosystem"
    ]
  },
  {
    id: "q13", section: "E", label: "13. Biggest opportunity for Excel FM in the next five years",
    type: "radio", options: [
      "Expanding our audience through online streaming and podcasts.",
      "Creating more locally relevant content that connects with Port Harcourt residents.",
      "Improving revenue through non-traditional sources like events and sponsored digital content.",
      "Upgrading our technology to improve broadcast quality and efficiency."
    ]
  },
  {
    id: "q14", section: "E", label: "14. Most important management priority for Excel FM right now",
    type: "radio", options: [
      "Upgrading equipment and technology.",
      "Retraining staff in digital and modern journalism skills.",
      "Developing a stronger, more unique brand and content strategy.",
      "Aggressively seeking new revenue streams."
    ]
  },
  {
    id: "q15", section: "E", label: "15. What is the single biggest change you would recommend to the management of Excel FM?",
    type: "textarea"
  }
];

const LIKERT = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];

const SECTION_LABELS = {
  A: "Section A: Demographic Information",
  B: "Section B: Management & Operational Challenges",
  C: "Section C: Digital Transformation & Prospects",
  D: "Section D: Content & Human Capital",
  E: "Section E: Prospects & Future Direction"
};

const SECTION_COLORS = {
  A: "#1a3a5c",
  B: "#7b2d2d",
  C: "#1a4a2e",
  D: "#3d2a6b",
  E: "#4a3000"
};

// ---- Persistent storage helpers ----
async function loadResponses() {
  try {
    const result = await window.storage.get("mercy_responses", true);
    return result ? JSON.parse(result.value) : [];
  } catch { return []; }
}
async function saveResponse(entry) {
  try {
    const existing = await loadResponses();
    existing.push(entry);
    await window.storage.set("mercy_responses", JSON.stringify(existing), true);
    return true;
  } catch { return false; }
}

// ---- Sub-components ----
function LikertField({ id, value, onChange }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
      {LIKERT.map(opt => (
        <label key={opt} style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "6px 14px", borderRadius: "20px", cursor: "pointer",
          border: `2px solid ${value === opt ? "#c8973a" : "#ddd"}`,
          background: value === opt ? "#fdf3e0" : "#fafafa",
          fontWeight: value === opt ? "700" : "400",
          fontSize: "13px", transition: "all 0.15s"
        }}>
          <input type="radio" name={id} value={opt} checked={value === opt}
            onChange={() => onChange(opt)} style={{ display: "none" }} />
          {opt}
        </label>
      ))}
    </div>
  );
}

function RadioField({ id, options, value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
      {options.map(opt => (
        <label key={opt} style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "9px 16px", borderRadius: "8px", cursor: "pointer",
          border: `2px solid ${value === opt ? "#c8973a" : "#e0e0e0"}`,
          background: value === opt ? "#fdf3e0" : "#fafafa",
          fontWeight: value === opt ? "600" : "400",
          fontSize: "14px", transition: "all 0.15s"
        }}>
          <input type="radio" name={id} value={opt} checked={value === opt}
            onChange={() => onChange(opt)} style={{ accentColor: "#c8973a" }} />
          {opt}
        </label>
      ))}
    </div>
  );
}

function CheckboxField({ id, options, value = [], onChange }) {
  const toggle = (opt) => {
    if (value.includes(opt)) onChange(value.filter(v => v !== opt));
    else onChange([...value, opt]);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
      {options.map(opt => (
        <label key={opt} style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "9px 16px", borderRadius: "8px", cursor: "pointer",
          border: `2px solid ${value.includes(opt) ? "#c8973a" : "#e0e0e0"}`,
          background: value.includes(opt) ? "#fdf3e0" : "#fafafa",
          fontWeight: value.includes(opt) ? "600" : "400",
          fontSize: "14px", transition: "all 0.15s"
        }}>
          <input type="checkbox" checked={value.includes(opt)}
            onChange={() => toggle(opt)} style={{ accentColor: "#c8973a" }} />
          {opt}
        </label>
      ))}
    </div>
  );
}

function QuestionCard({ q, value, onChange, error }) {
  return (
    <div style={{
      background: "#fff", borderRadius: "12px", padding: "20px 24px",
      marginBottom: "16px", boxShadow: error ? "0 0 0 2px #e53935" : "0 2px 8px rgba(0,0,0,0.07)",
      borderLeft: `5px solid ${SECTION_COLORS[q.section]}`
    }}>
      <div style={{ fontWeight: "600", fontSize: "15px", color: "#1a1a1a", marginBottom: "4px" }}>
        {q.label}
      </div>
      {error && <div style={{ color: "#e53935", fontSize: "12px", marginBottom: "6px" }}>⚠ This question is required</div>}
      {q.type === "likert" && <LikertField id={q.id} value={value} onChange={onChange} />}
      {(q.type === "radio" || q.type === "rating") && <RadioField id={q.id} options={q.options || LIKERT} value={value} onChange={onChange} />}
      {q.type === "checkbox" && <CheckboxField id={q.id} options={q.options} value={value} onChange={onChange} />}
      {q.type === "textarea" && (
        <textarea value={value || ""} onChange={e => onChange(e.target.value)}
          rows={4} placeholder="Write your recommendation here..."
          style={{
            width: "100%", marginTop: "8px", padding: "12px", borderRadius: "8px",
            border: "2px solid #e0e0e0", fontSize: "14px", resize: "vertical",
            fontFamily: "inherit", outline: "none", boxSizing: "border-box"
          }} />
      )}
    </div>
  );
}

// ---- Results View ----
function ResultsView({ responses, onBack }) {
  const total = responses.length;
  if (total === 0) return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: "48px" }}>📭</div>
      <div style={{ fontSize: "20px", fontWeight: "700", marginTop: "16px" }}>No responses yet</div>
      <div style={{ color: "#888", marginTop: "8px" }}>Share the link to start collecting answers.</div>
      <button onClick={onBack} style={btnStyle("#1a3a5c")}>← Back</button>
    </div>
  );

  function countOptions(qid, opts) {
    const counts = {};
    (opts || LIKERT).forEach(o => counts[o] = 0);
    responses.forEach(r => {
      const val = r.answers[qid];
      if (val && counts[val] !== undefined) counts[val]++;
    });
    return counts;
  }

  function countCheckbox(qid, opts) {
    const counts = {};
    opts.forEach(o => counts[o] = 0);
    responses.forEach(r => {
      const val = r.answers[qid];
      if (Array.isArray(val)) val.forEach(v => { if (counts[v] !== undefined) counts[v]++; });
    });
    return counts;
  }

  return (
    <div style={{ fontFamily: "'Georgia', serif", maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <div style={{
        background: "linear-gradient(135deg, #1a3a5c 0%, #0d2035 100%)",
        color: "#fff", borderRadius: "16px", padding: "32px", marginBottom: "28px", textAlign: "center"
      }}>
        <div style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8973a", marginBottom: "8px" }}>Results Dashboard</div>
        <div style={{ fontSize: "28px", fontWeight: "700" }}>Excel FM Questionnaire</div>
        <div style={{ marginTop: "12px", fontSize: "18px" }}>
          <span style={{ background: "#c8973a", borderRadius: "20px", padding: "4px 18px", fontWeight: "700" }}>{total} Response{total !== 1 ? "s" : ""}</span>
        </div>
      </div>

      {/* Respondent list */}
      <div style={{ background: "#fff", borderRadius: "12px", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
        <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "12px", color: "#1a3a5c" }}>👥 All Respondents</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ background: "#f0f4f8" }}>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Date</th>
            </tr>
          </thead>
          <tbody>
            {responses.map((r, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
                <td style={tdStyle}>{i + 1}</td>
                <td style={tdStyle}>{r.name}</td>
                <td style={tdStyle}>{r.email}</td>
                <td style={tdStyle}>{new Date(r.timestamp).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary per question */}
      {QUESTIONS.map(q => {
        if (q.type === "textarea") {
          const answers = responses.map(r => r.answers[q.id]).filter(Boolean);
          return (
            <div key={q.id} style={{ background: "#fff", borderRadius: "12px", padding: "20px 24px", marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", borderLeft: `5px solid ${SECTION_COLORS[q.section]}` }}>
              <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "12px" }}>{q.label}</div>
              {answers.length === 0 ? <div style={{ color: "#aaa" }}>No answers yet.</div> :
                answers.map((a, i) => (
                  <div key={i} style={{ background: "#f8f8f8", borderRadius: "8px", padding: "10px 14px", marginBottom: "8px", fontSize: "14px", color: "#333" }}>"{a}"</div>
                ))}
            </div>
          );
        }
        const opts = q.type === "checkbox" ? q.options : (q.options || LIKERT);
        const counts = q.type === "checkbox" ? countCheckbox(q.id, opts) : countOptions(q.id, opts);
        const max = Math.max(...Object.values(counts), 1);
        return (
          <div key={q.id} style={{ background: "#fff", borderRadius: "12px", padding: "20px 24px", marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", borderLeft: `5px solid ${SECTION_COLORS[q.section]}` }}>
            <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "14px" }}>{q.label}</div>
            {opts.map(opt => (
              <div key={opt} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                  <span>{opt}</span>
                  <span style={{ fontWeight: "700" }}>{counts[opt]} ({total > 0 ? Math.round(counts[opt] / total * 100) : 0}%)</span>
                </div>
                <div style={{ background: "#f0f0f0", borderRadius: "6px", height: "10px", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: "6px",
                    background: SECTION_COLORS[q.section],
                    width: `${max > 0 ? (counts[opt] / max) * 100 : 0}%`,
                    transition: "width 0.5s"
                  }} />
                </div>
              </div>
            ))}
          </div>
        );
      })}
      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button onClick={onBack} style={btnStyle("#1a3a5c")}>← Back to Form</button>
      </div>
    </div>
  );
}

const thStyle = { padding: "10px 12px", textAlign: "left", fontWeight: "600", color: "#444" };
const tdStyle = { padding: "8px 12px", color: "#333" };
const btnStyle = (bg) => ({
  marginTop: "16px", padding: "12px 32px", background: bg, color: "#fff",
  border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "700",
  cursor: "pointer", letterSpacing: "0.5px"
});

// ---- Main App ----
export default function App() {
  const [page, setPage] = useState("form"); // form | success | results
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resultsPass, setResultsPass] = useState("");
  const [showPassPrompt, setShowPassPrompt] = useState(false);
  const [passError, setPassError] = useState("");

  useEffect(() => {
    loadResponses().then(setResponses);
  }, []);

  const setAnswer = (id, val) => {
    setAnswers(a => ({ ...a, [id]: val }));
    setErrors(e => { const n = { ...e }; delete n[id]; return n; });
  };

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = true;
    if (!email.trim() || !email.includes("@")) errs.email = true;
    QUESTIONS.forEach(q => {
      const v = answers[q.id];
      if (q.type === "checkbox") { if (!v || v.length === 0) errs[q.id] = true; }
      else if (q.type !== "textarea") { if (!v) errs[q.id] = true; }
    });
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // scroll to first error
      const firstKey = Object.keys(errs)[0];
      document.getElementById(firstKey)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setLoading(true);
    const entry = { name, email, timestamp: Date.now(), answers };
    const ok = await saveResponse(entry);
    setLoading(false);
    if (ok) {
      setResponses(await loadResponses());
      setPage("success");
    } else {
      alert("There was an error saving your response. Please try again.");
    }
  };

  const handleViewResults = () => {
    const pass = prompt("Enter the results password:");
    if (pass === "excelfm2025") {
      loadResponses().then(r => { setResponses(r); setPage("results"); });
    } else if (pass !== null) {
      alert("Incorrect password.");
    }
  };

  if (page === "results") return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", padding: "20px" }}>
      <ResultsView responses={responses} onBack={() => setPage("form")} />
    </div>
  );

  if (page === "success") return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "#fff", borderRadius: "20px", padding: "48px 40px", textAlign: "center", maxWidth: "480px", boxShadow: "0 8px 32px rgba(0,0,0,0.10)" }}>
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>🎉</div>
        <div style={{ fontSize: "26px", fontWeight: "800", color: "#1a3a5c", marginBottom: "10px" }}>Thank You!</div>
        <div style={{ color: "#555", fontSize: "15px", lineHeight: "1.6" }}>
          Your response has been recorded successfully.<br />
          Your participation is greatly appreciated.
        </div>
        <button onClick={() => { setPage("form"); setName(""); setEmail(""); setAnswers({}); setErrors({}); }}
          style={{ ...btnStyle("#c8973a"), marginTop: "28px" }}>Submit Another Response</button>
      </div>
    </div>
  );

  // Group questions by section
  const sections = ["A", "B", "C", "D", "E"];

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a3a5c 0%, #0d2035 100%)",
        color: "#fff", padding: "36px 20px", textAlign: "center"
      }}>
        <div style={{ fontSize: "12px", letterSpacing: "4px", color: "#c8973a", textTransform: "uppercase", marginBottom: "10px" }}>
          Academic Research Questionnaire
        </div>
        <div style={{ fontSize: "22px", fontWeight: "700", maxWidth: "640px", margin: "0 auto", lineHeight: "1.4" }}>
          An Examination of the Challenges and Prospects of Media Management in Port Harcourt
        </div>
        <div style={{ marginTop: "8px", color: "#adc4d8", fontSize: "14px" }}>Case Study: Excel FM</div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "24px 16px" }}>
        {/* Intro */}
        <div style={{ background: "#fff", borderRadius: "12px", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", borderLeft: "5px solid #c8973a" }}>
          <div style={{ fontSize: "14px", color: "#444", lineHeight: "1.7" }}>
            Dear Respondent, I am a student/researcher conducting a study on the management challenges and future prospects of radio broadcasting in Port Harcourt, using Excel FM as a case study. This questionnaire is designed to gather your valuable insights and opinions for <strong>academic purposes only</strong>. Your responses will be treated with the utmost confidentiality. Please answer the questions as honestly as possible. Thank you for your cooperation.
          </div>
        </div>

        {/* Name & Email */}
        <div style={{ background: "#fff", borderRadius: "12px", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
          <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "14px", color: "#1a3a5c" }}>Your Information</div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: "200px" }} id="name">
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#555" }}>Full Name *</label>
              <input value={name} onChange={e => { setName(e.target.value); setErrors(er => { const n = { ...er }; delete n.name; return n; }); }}
                placeholder="Enter your full name"
                style={{ display: "block", width: "100%", marginTop: "6px", padding: "10px 14px", borderRadius: "8px", border: `2px solid ${errors.name ? "#e53935" : "#ddd"}`, fontSize: "14px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
              {errors.name && <div style={{ color: "#e53935", fontSize: "12px", marginTop: "4px" }}>⚠ Name is required</div>}
            </div>
            <div style={{ flex: 1, minWidth: "200px" }} id="email">
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#555" }}>Email Address *</label>
              <input type="email" value={email} onChange={e => { setEmail(e.target.value); setErrors(er => { const n = { ...er }; delete n.email; return n; }); }}
                placeholder="Enter your email"
                style={{ display: "block", width: "100%", marginTop: "6px", padding: "10px 14px", borderRadius: "8px", border: `2px solid ${errors.email ? "#e53935" : "#ddd"}`, fontSize: "14px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
              {errors.email && <div style={{ color: "#e53935", fontSize: "12px", marginTop: "4px" }}>⚠ Valid email is required</div>}
            </div>
          </div>
        </div>

        {/* Questions by section */}
        {sections.map(sec => {
          const qs = QUESTIONS.filter(q => q.section === sec);
          return (
            <div key={sec} style={{ marginBottom: "8px" }}>
              <div style={{
                background: SECTION_COLORS[sec], color: "#fff",
                borderRadius: "10px 10px 0 0", padding: "12px 24px",
                fontWeight: "700", fontSize: "14px", letterSpacing: "0.5px"
              }}>
                {SECTION_LABELS[sec]}
              </div>
              <div style={{ background: "rgba(255,255,255,0.5)", borderRadius: "0 0 10px 10px", padding: "8px 0 4px" }}>
                {qs.map(q => (
                  <div key={q.id} id={q.id}>
                    <QuestionCard q={q} value={answers[q.id]} onChange={v => setAnswer(q.id, v)} error={!!errors[q.id]} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Submit */}
        <div style={{ textAlign: "center", marginTop: "28px", paddingBottom: "40px" }}>
          <button onClick={handleSubmit} disabled={loading}
            style={{ ...btnStyle(loading ? "#aaa" : "#c8973a"), padding: "14px 48px", fontSize: "16px", borderRadius: "10px" }}>
            {loading ? "Submitting..." : "Submit Questionnaire ✓"}
          </button>
          <div style={{ marginTop: "20px" }}>
            <button onClick={handleViewResults}
              style={{ background: "none", border: "none", color: "#1a3a5c", cursor: "pointer", fontSize: "13px", textDecoration: "underline" }}>
              View Results (Researcher Access)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
