import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function CommentList() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let channel;

    async function load() {
      setLoading(true);
      const { data, error } = await supabase
        .from("comments")
        .select("id, author_name, content, created_at")
        .eq("approved", true)
        .order("created_at", { ascending: false })
        .limit(100);

      if (!error) setComments(data || []);
      setLoading(false);

      // Realtime subscription for new approved comments.
      channel = supabase
        .channel("comments")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "comments" },
          (payload) => {
            const newRow = payload.new;
            if (newRow.approved) {
              setComments((prev) => [newRow, ...prev]);
            }
          }
        )
        .subscribe();
    }

    load();

    return () => {
      if (channel) {
        try {
          supabase.removeChannel(channel);
        } catch (e) {
          // best-effort cleanup
          console.warn("channel cleanup:", e);
        }
      }
    };
  }, []);

  if (loading) return <div className="small">Loading...</div>;
  if (!comments.length) return <div className="small">No comments yet.</div>;

  return (
    <div>
      {comments.map((c) => (
        <div className="comment" key={c.id}>
          <div style={{ fontWeight: 600 }}>{c.author_name || "Anonymous"}</div>
          <div style={{ marginTop: 4 }}>{c.content}</div>
          <div className="small" style={{ marginTop: 6 }}>
            {new Date(c.created_at).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
