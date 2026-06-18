import React, { useState } from "react";
import CommentList from "./components/CommentList";
import CommentForm from "./components/CommentForm";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="container">
      <div className="header">
        <h1>WakieFans — Comments</h1>
        <button onClick={() => setShowAdmin((s) => !s)}>
          {showAdmin ? "Hide Admin" : "Admin"}
        </button>
      </div>

      <div className="card">
        <h2>Leave a comment</h2>
        <CommentForm />
      </div>

      <div className="card">
        <h2>Recent comments</h2>
        <CommentList />
      </div>

      {showAdmin && (
        <div className="card">
          <h2>Admin — Moderation</h2>
          <AdminPanel />
        </div>
      )}
    </div>
  );
}
