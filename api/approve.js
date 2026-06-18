import { createClient } from "@supabase/supabase-js";

const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_SECRET = process.env.ADMIN_SECRET;

const supabase = createClient(process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL, SERVICE_KEY);

export default async function handler(req, res) {
  const provided = req.headers["x-admin-secret"] || "";
  if (!ADMIN_SECRET || provided !== ADMIN_SECRET) {
    return res.status(401).send("Unauthorized");
  }

  if (req.method !== "POST") {
    return res.status(405).send("Method not allowed");
  }

  try {
    const { id } = req.body;
    if (!id) return res.status(400).send("Missing id");

    const { error } = await supabase
      .from("comments")
      .update({ approved: true })
      .eq("id", id);

    if (error) throw error;

    res.status(200).send("ok");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message || String(err));
  }
}
