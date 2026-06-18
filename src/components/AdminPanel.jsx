import React, { useEffect, useState } from "react";

/**
 * AdminPanel uses two server-side endpoints:
 * - GET /api/pending   -> returns pending comments (approved=false)
 * - POST /api/approve  -> body: { id } -> sets approved=true
 *
 * Both endpoints require the header: x-admin-secret: <your secret>
 *
 * You must deploy the API files (api/pending.js, api/approve.js) to Vercel (or another provider)
 * and set SUPABASE_SERVICE_ROLE_KEY and ADMIN_SECRET on the server-side environment.
 */

export default function AdminPanel() {
  const [secret, setSecret] = useState("");
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchPending() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/pending", {
        headers: { "x-admin-secret": secret },
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      const data = await res.json();
      setPending(data);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (secret) fetchPending();
  }, [secret]);

  async function approve(id) {
    try {
      const res = await fetch("/api/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": secret,
        },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error(await res.text());
      // remove locally
      setPending((p) => p.filter((c) => c.id !== id));
    } catch (err) {
      alert("Approve failed: " + err.message);
    }
  }

  return (
    <div>
      <div className="small">Enter admin secret to load pending comments</div>
      <div style={{ marginTop: 8 }}>
        <input
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          placeholder="Admin secret"
        />
        <button onClick={fetchPending} style={{ marginLeft: 8 }}>
          Load
        </button>
      </div>

      {loading && <div className="small">Loading...</div>}
      {error && <div style={{ color: "crimson" }}>{error}</div>}

      <div style={{ marginTop: 12 }}>
        {pending.length === 0 && <div className="small">No pending comments</div>}
        {pending.map((c) => (
          <div key={c.id} className="comment">
            <div style={{ fontWeight: 600 }}>{c.author_name || "Anonymous"}</div>
            <div style={{ marginTop: 6 }}>{c.content}</div>
            <div className="small" style={{ marginTop: 6 }}>
              {new Date(c.created_at).toLocaleString()}
            </div>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => approve(c.id)}>Approve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
