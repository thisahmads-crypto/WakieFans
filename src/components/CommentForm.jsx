import React, { useState } from "react";
import { supabase } from "../lib/supabase";

export default function CommentForm() {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault(); // prevents full page reload
    if (!content.trim()) return;

    setStatus("sending");
    const { error } = await supabase.from("comments").insert([
      {
        author_name: name || "Anonymous",
        content: content.trim(),
        approved: false // moderation
      }
    ]);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("sent");
      setContent("");
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label className="small">Name (optional)</label>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <label className="small">Comment</label>
        <textarea
          placeholder="Share something..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="submit">
          {status === "sending" ? "Sending…" : "Submit for review"}
        </button>
        {status === "sent" && (
          <span style={{ marginLeft: 8 }} className="small">
            Submitted — awaiting moderation
          </span>
        )}
        {status === "error" && (
          <span style={{ marginLeft: 8, color: "crimson" }}>
            Error submitting
          </span>
        )}
      </div>
    </form>
  );
}
