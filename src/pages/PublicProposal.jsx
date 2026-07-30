import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CRM_API_BASE_URL } from "../api/config";

export default function PublicProposal() {
  const { token } = useParams();
  const [proposal, setProposal] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${CRM_API_BASE_URL}/public/proposals/${encodeURIComponent(token)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to open proposal.");
        setProposal(data.proposal);
      })
      .catch((err) => setError(err.message));
  }, [token]);

  const respond = async (decision) => {
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`${CRM_API_BASE_URL}/public/proposals/${encodeURIComponent(token)}/respond`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save response.");
      setProposal((current) => ({ ...current, status: data.proposal.status }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const shell = {
    minHeight: "100vh", background: "#f3f7f4", padding: "40px 18px",
    fontFamily: "Inter, system-ui, sans-serif", color: "#17231b",
  };

  if (error && !proposal) {
    return <main style={shell}><div style={card}><h2>Proposal unavailable</h2><p>{error}</p></div></main>;
  }
  if (!proposal) return <main style={shell}><div style={card}>Loading proposal…</div></main>;

  const terminal = ["Accepted", "Rejected", "Expired"].includes(proposal.status);
  return (
    <main style={shell}>
      <section style={card}>
        <div style={{ color: "#166534", fontWeight: 800, letterSpacing: ".04em" }}>MANOD TECHNOLOGIES</div>
        <h1 style={{ marginBottom: 6 }}>{proposal.subject}</h1>
        <p style={{ color: "#637066", marginTop: 0 }}>Prepared for {proposal.lead_name}</p>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", padding: "16px 0", borderTop: "1px solid #e3e9e5", borderBottom: "1px solid #e3e9e5" }}>
          <span><strong>Value:</strong> ₹{Number(proposal.value || 0).toLocaleString("en-IN")}</span>
          <span><strong>Valid until:</strong> {proposal.due_date ? new Date(proposal.due_date).toLocaleDateString("en-IN") : "Not specified"}</span>
          <span><strong>Status:</strong> {proposal.status}</span>
        </div>
        <article style={{ lineHeight: 1.65, padding: "22px 0" }} dangerouslySetInnerHTML={{ __html: proposal.body || "<p>Proposal details will be provided by our team.</p>" }} />
        {terminal ? (
          <div style={{ padding: 16, borderRadius: 10, background: "#edf7ef", fontWeight: 700 }}>
            Proposal status: {proposal.status}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button disabled={submitting} onClick={() => respond("accept")} style={primaryButton}>Accept Proposal</button>
            <button disabled={submitting} onClick={() => respond("reject")} style={secondaryButton}>Reject Proposal</button>
          </div>
        )}
        {error && <p style={{ color: "#b42318" }}>{error}</p>}
      </section>
    </main>
  );
}

const card = {
  maxWidth: 820, margin: "0 auto", background: "#fff", padding: "34px",
  borderRadius: 16, boxShadow: "0 12px 40px rgba(23,35,27,.09)",
};
const primaryButton = {
  border: 0, borderRadius: 9, background: "#166534", color: "#fff",
  padding: "12px 20px", fontWeight: 750, cursor: "pointer",
};
const secondaryButton = {
  ...primaryButton, background: "#fff", color: "#8a241d", border: "1px solid #d7aaa6",
};
