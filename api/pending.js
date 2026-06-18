// Vercel-style serverless function. Deploy to Vercel or other serverless host
import { createClient } from "@supabase/supabase-js";

const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_SECRET = process.env.ADMIN_SECRET;

const supabase = createClient(process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL, SERVICE_KEY);

export default async function handler(req, res) {
  const provided = req.headers["x-admin-secret"] || req.query.admin_secret || "";
  if (!ADMIN_SECRET || provided !== ADMIN_SECRET) {
    return res.status(401).send("Unauthorized");
  }

  try {
    const { data, error } = await supabase
      .from("comments")
      .select("id, author_name, content, created_at")
      .eq("approved", false)
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) throw error;
    res.setHeader("Content-Type", "application/json");
    res.status(200).send(JSON.stringify(data));
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message || String(err));
  }
}
