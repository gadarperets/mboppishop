import { getSql, isDbAvailable } from "./_db.js";

function generateAffiliationCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "MBP-";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function parseUser(row) {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role,
    sellerId: row.seller_id || undefined,
    avatarColor: row.avatar_color,
    initials: row.initials,
    joinedDate: row.joined_date,
    country: row.country,
    boutiqueName: row.boutique_name || undefined,
    ownerContact: row.owner_contact || undefined,
    boutiqueLocation: row.boutique_location || undefined,
    affiliationCode: row.affiliation_code || undefined,
  };
}

export default async function handler(req, res) {
  if (!isDbAvailable()) {
    return res.status(503).json({ error: "Database not configured" });
  }

  const sql = getSql();
  const action = req.query.action || "login";

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body;

    // ── LOGIN ──
    if (action === "login") {
      const rows = await sql`
        SELECT * FROM users WHERE email = ${body.email.toLowerCase()} AND password = ${body.password}
      `;
      if (rows.length === 0) {
        return res.status(401).json({ error: "Email ou mot de passe incorrect" });
      }
      return res.status(200).json(parseUser(rows[0]));
    }

    // ── REGISTER ──
    if (action === "register") {
      const existing = await sql`SELECT id FROM users WHERE email = ${body.email.toLowerCase()}`;
      if (existing.length > 0) {
        return res.status(409).json({ error: "Cet email est déjà utilisé" });
      }

      const id = `user-${Date.now()}`;
      const isSellerRole = ["seller", "boutique", "vendor"].includes(body.role);
      const avatarColors = ["#b8552f", "#5c4a32", "#7c6f5b", "#6b7c5e", "#c9a84c", "#8b5e3c"];
      const initials = body.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

      await sql`
        INSERT INTO users (
          id, email, name, role, password, country, avatar_color, initials,
          joined_date, seller_id, boutique_name, owner_contact, boutique_location, affiliation_code
        ) VALUES (
          ${id}, ${body.email.toLowerCase()}, ${body.name}, ${body.role}, ${body.password},
          ${body.country || "FR"}, ${avatarColors[Math.floor(Math.random() * 6)]},
          ${initials}, ${new Date().toISOString().split("T")[0]},
          ${isSellerRole ? `seller-${Date.now()}` : null},
          ${body.boutiqueName || null},
          ${body.ownerContact || null},
          ${body.boutiqueLocation || null},
          ${body.role === "vendor" ? generateAffiliationCode() : null}
        )
      `;

      const rows = await sql`SELECT * FROM users WHERE id = ${id}`;
      return res.status(201).json(parseUser(rows[0]));
    }

    return res.status(400).json({ error: "Unknown action" });
  } catch (err) {
    return res.status(500).json({ error: `Auth failed: ${err.message}` });
  }
}
