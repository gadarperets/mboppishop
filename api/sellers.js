import { getSql, isDbAvailable } from "./_db.js";

function parseSeller(row) {
  return {
    userId: row.user_id,
    role: row.role,
    sellerName: row.seller_name,
    avatarColor: row.avatar_color,
    initials: row.initials,
    location: row.location,
    bio: row.bio,
  };
}

export default async function handler(req, res) {
  if (!isDbAvailable()) {
    return res.status(503).json({ error: "Database not configured" });
  }

  const sql = getSql();
  const method = req.method;

  // ── GET: all sellers ──
  if (method === "GET") {
    try {
      const rows = await sql`SELECT * FROM sellers ORDER BY created_at DESC`;
      return res.status(200).json(rows.map(parseSeller));
    } catch (err) {
      return res.status(500).json({ error: `Fetch failed: ${err.message}` });
    }
  }

  // ── POST: register/update seller ──
  if (method === "POST") {
    try {
      const body = req.body;
      await sql`
        INSERT INTO sellers (user_id, role, seller_name, avatar_color, initials, location, bio)
        VALUES (
          ${body.userId}, ${body.role}, ${body.sellerName},
          ${body.avatarColor}, ${body.initials}, ${body.location}, ${body.bio || ""}
        )
        ON CONFLICT (user_id) DO UPDATE SET
          seller_name = ${body.sellerName},
          avatar_color = ${body.avatarColor},
          initials = ${body.initials},
          location = ${body.location},
          bio = ${body.bio || ""}
      `;
      return res.status(201).json({ success: true });
    } catch (err) {
      return res.status(500).json({ error: `Save failed: ${err.message}` });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
