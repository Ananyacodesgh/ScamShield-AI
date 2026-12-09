
import { useState, useEffect } from "react";
import "./App.css";
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
function App() {
  const [listing, setListing] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // History states
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const sampleListing =
    "We are hiring 20 interns for remote work! Earn Rs. 35000 monthly. No experience required. Pay Rs. 999 as a refundable registration fee to secure your position. Immediate selection guaranteed!";

  // Fetch saved analyses from PostgreSQL
  async function fetchHistory() {
    setHistoryLoading(true);

    try {
      const response = await fetch(`${API_URL}/history`);

      if (!response.ok) {
        throw new Error("Could not load analysis history.");
      }

      const data = await response.json();
      setHistory(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setHistoryLoading(false);
    }
  }

  // Load history when the website opens
  useEffect(() => {
    fetchHistory();
  }, []);

  async function analyseListing() {
    if (!listing.trim()) {
      setError("Please paste an internship description first.");
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");
    setShowHistory(false);

    try {
      const response = await fetch(`${API_URL}/analyze`, { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ listing }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Analysis failed.");
      }

      setResult(data);

      // Refresh history after saving a new analysis
      fetchHistory();

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the AI server. Make sure your Python backend is running on port 8000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function clearAll() {
    setListing("");
    setResult(null);
    setError("");
  }

  // Open a previously saved analysis
  function viewPreviousAnalysis(item) {
    setListing(item.listing);
    setResult({
      risk_score: item.risk_score,
      risk_level: item.risk_level,
      summary: item.summary,
      findings: item.findings || [],
      recommendation: item.recommendation,
      verification_steps: item.verification_steps || [],
    });

    setShowHistory(false);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function riskClass(score) {
    if (score >= 60) return "high";
    if (score >= 30) return "medium";
    return "low";
  }

  return (
    <div className="app">

      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>
            ScamShield<span className="brand-ai"> AI</span>
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <button
            className="sample-button"
            onClick={() => {
              setShowHistory(!showHistory);
              setResult(null);
              setError("");
              if (!showHistory) fetchHistory();
            }}
          >
            {showHistory ? "← Back to analyser" : "◷ History"}
          </button>

          <div className="nav-tag">INTERNSHIP SAFETY TOOL</div>
        </div>
      </nav>

      <main>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            AI-POWERED INTERNSHIP PROTECTION
          </div>

          <h1>
            Your next internship
            <br />
            <span>shouldn't be a scam.</span>
          </h1>

          <p className="hero-description">
            Analyse internship listings, identify suspicious claims
            and make informed decisions before you apply.
          </p>
        </section>

        {showHistory ? (

          <section className="workspace">
            <div className="section-heading">
              <div>
                <h2>Analysis History</h2>
                <p>Your previously analysed internship listings.</p>
              </div>

              <button
                className="sample-button"
                onClick={fetchHistory}
              >
                ↻ Refresh
              </button>
            </div>

            {historyLoading ? (
              <div className="input-card">
                Loading your saved analyses...
              </div>
            ) : history.length === 0 ? (
              <div className="input-card">
                <h3>No analysis history yet</h3>
                <p>
                  Your completed internship analyses will appear here.
                </p>
              </div>
            ) : (
              <div className="input-card">

                <p style={{ marginBottom: "18px" }}>
                  {history.length} saved analysis
                  {history.length !== 1 ? " records" : " record"}
                </p>

                {history.map((item) => (
                  <div
                    className="finding"
                    key={item.id}
                    style={{
                      marginBottom: "15px",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ flex: 1, minWidth: "180px" }}>
                      <h4>
                        {item.listing.slice(0, 85)}
                        {item.listing.length > 85 ? "..." : ""}
                      </h4>

                      <p>
                        {item.created_at
                          ? new Date(item.created_at).toLocaleString()
                          : "Date unavailable"}
                      </p>

                      <span
                        className={`risk-badge ${riskClass(item.risk_score)}`}
                      >
                        {item.risk_level}
                      </span>

                      <strong style={{ marginLeft: "10px" }}>
                        {item.risk_score}/100
                      </strong>
                    </div>

                    <button
                      className="sample-button"
                      onClick={() => viewPreviousAnalysis(item)}
                    >
                      View Analysis →
                    </button>
                  </div>
                ))}

              </div>
            )}
          </section>

        ) : (

          <section className="workspace">

            <div className="section-heading">
              <div>
                <h2>Analyse an opportunity</h2>
                <p>Paste the internship description below.</p>
              </div>
              <span className="secure-label">AI ANALYSIS</span>
            </div>

            <div className="input-card">

              <div className="input-header">
                <label htmlFor="listing">INTERNSHIP DESCRIPTION</label>
                <span>{listing.length} characters</span>
              </div>

              <textarea
                id="listing"
                value={listing}
                onChange={(e) => {
                  setListing(e.target.value);
                  setResult(null);
                  setError("");
                }}
                placeholder="Paste the complete internship description here..."
              />

              <div className="input-footer">
                <button
                  className="sample-button"
                  onClick={() => {
                    setListing(sampleListing);
                    setResult(null);
                    setError("");
                  }}
                >
                  ↗ Try sample listing
                </button>

                <button className="clear-button" onClick={clearAll}>
                  Clear
                </button>
              </div>

              <button
                className="analyse-button"
                onClick={analyseListing}
                disabled={loading}
              >
                {loading ? "✦ AI is analysing..." : "✦ Analyse Listing"}
              </button>

              <p className="disclaimer">
                Analysis powered by Google's Gemini AI model.
              </p>

              {error && (
                <div className="finding" style={{ marginTop: "15px" }}>
                  <div className="finding-icon">!</div>
                  <div>
                    <h4>Something went wrong</h4>
                    <p>{error}</p>
                  </div>
                </div>
              )}

            </div>

            {result && (
              <section className="results">

                <div className="result-heading">
                  <div>
                    <span className="result-eyebrow">AI ASSESSMENT</span>
                    <h2>Analysis complete</h2>
                  </div>

                  <span className={`risk-badge ${riskClass(result.risk_score)}`}>
                    {result.risk_level}
                  </span>
                </div>

                <div className="score-card">
                  <div>
                    <p>Potential risk indicators</p>
                    <h3>
                      {result.risk_score}
                      <span>/100</span>
                    </h3>
                  </div>

                  <div className="score-track">
                    <div style={{ width: `${result.risk_score}%` }}></div>
                  </div>
                </div>

                <div className="recommendation">
                  <h4>AI Summary</h4>
                  <p>{result.summary}</p>
                </div>

                <h3 className="findings-title">
                  Detected warning signs ({result.findings?.length || 0})
                </h3>

                {result.findings?.length > 0 ? (
                  result.findings.map((item, index) => (
                    <div className="finding" key={index}>
                      <div className="finding-icon">!</div>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>

                        {item.evidence && (
                          <p style={{ marginTop: "8px" }}>
                            <strong>Evidence: </strong>
                            "{item.evidence}"
                          </p>
                        )}

                        <p style={{ marginTop: "6px" }}>
                          <strong>Severity: </strong>
                          {item.severity}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="finding">
                    <div className="finding-icon neutral">i</div>
                    <div>
                      <h4>No significant warning signs identified</h4>
                      <p>
                        This does not guarantee that the internship is legitimate.
                        Verify the employer independently.
                      </p>
                    </div>
                  </div>
                )}

                <div className="recommendation">
                  <h4>AI Recommendation</h4>
                  <p>{result.recommendation}</p>
                </div>

                {result.verification_steps?.length > 0 && (
                  <div className="verification">
                    <h3 className="findings-title">
                      Verification checklist
                    </h3>

                    {result.verification_steps.map((step, index) => (
                      <div className="finding" key={index}>
                        <div className="finding-icon neutral">{index + 1}</div>
                        <div><p>{step}</p></div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="disclaimer">
                  AI-generated assessment, not a verified fraud determination.
                  Always independently verify internship opportunities.
                </p>

              </section>
            )}

          </section>
        )}

        <section className="features">
          <div className="feature">
            <span>01</span>
            <h3>Smart detection</h3>
            <p>Identify suspicious language and recruitment patterns.</p>
          </div>

          <div className="feature">
            <span>02</span>
            <h3>Clear explanations</h3>
            <p>Understand why something might be suspicious.</p>
          </div>

          <div className="feature">
            <span>03</span>
            <h3>Safer decisions</h3>
            <p>Know what to verify before sharing your information.</p>
          </div>
        </section>

      </main>

      <footer>
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>
            ScamShield<span className="brand-ai"> AI</span>
          </span>
        </div>

        <p>Built to make internship hunting safer.</p>
      </footer>

    </div>
  );
}

export default App;
