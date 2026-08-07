import { getSql, isDbAvailable } from "./_db.js";

function safeParse(val, fallback) {
  if (typeof val !== "string") return fallback;
  try { return JSON.parse(val); } catch { return fallback; }
}

function parseProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    categoryId: row.category_id,
    price: parseFloat(row.price),
    oldPrice: row.old_price ? parseFloat(row.old_price) : undefined,
    image: row.image,
    photos: safeParse(row.photos, []),
    description: row.description,
    details: safeParse(row.details, []),
    sellerId: row.seller_id,
    rating: parseFloat(row.rating) || 0,
    reviewCount: parseInt(row.review_count) || 0,
    stock: parseInt(row.stock) || 0,
    tags: safeParse(row.tags, []),
    isNew: row.is_new,
    isBestseller: row.is_bestseller,
    materials: row.materials || "",
    colors: safeParse(row.colors, []),
    sizes: safeParse(row.sizes, undefined),
    warranty: row.warranty || undefined,
    vendorCommission: row.vendor_commission ? parseFloat(row.vendor_commission) : undefined,
    shippingFees: row.shipping_fees ? parseFloat(row.shipping_fees) : undefined,
  };
}

export default async function handler(req, res) {
  if (!isDbAvailable()) {
    return res.status(503).json({ error: "Database not configured" });
  }

  const sql = getSql();
  const method = req.method;

  // ── GET: fetch products ──
  if (method === "GET") {
    const sellerId = req.query.sellerId;
    try {
      let rows;
      if (sellerId) {
        rows = await sql`SELECT * FROM products WHERE seller_id = ${sellerId} ORDER BY created_at DESC`;
      } else {
        rows = await sql`SELECT * FROM products ORDER BY created_at DESC`;
      }
      return res.status(200).json(rows.map(parseProduct));
    } catch (err) {
      return res.status(500).json({ error: `Fetch failed: ${err.message}` });
    }
  }

  // ── POST: create product ──
  if (method === "POST") {
    try {
      const p = req.body;
      await sql`
        INSERT INTO products (
          id, slug, name, category_id, price, old_price, image, photos,
          description, details, seller_id, rating, review_count, stock,
          tags, is_new, is_bestseller, materials, colors, sizes,
          warranty, vendor_commission, shipping_fees
        ) VALUES (
          ${p.id}, ${p.slug || ""}, ${p.name}, ${p.categoryId || ""},
          ${p.price || 0}, ${p.oldPrice || null}, ${p.image || ""},
          ${JSON.stringify(p.photos || [])},
          ${p.description || ""}, ${JSON.stringify(p.details || [])},
          ${p.sellerId || ""}, ${p.rating || 0}, ${p.reviewCount || 0},
          ${p.stock || 0}, ${JSON.stringify(p.tags || [])},
          ${p.isNew || false}, ${p.isBestseller || false},
          ${p.materials || ""}, ${JSON.stringify(p.colors || [])},
          ${JSON.stringify(p.sizes || [])},
          ${p.warranty || null}, ${p.vendorCommission || null},
          ${p.shippingFees || null}
        )
      `;
      return res.status(201).json({ success: true, id: p.id });
    } catch (err) {
      return res.status(500).json({ error: `Create failed: ${err.message}` });
    }
  }

  // ── PUT: update product ──
  if (method === "PUT") {
    try {
      const p = req.body;
      await sql`
        UPDATE products SET
          name = ${p.name},
          category_id = ${p.categoryId},
          price = ${p.price},
          old_price = ${p.oldPrice || null},
          image = ${p.image},
          photos = ${JSON.stringify(p.photos || [])},
          description = ${p.description},
          stock = ${p.stock},
          warranty = ${p.warranty || null},
          vendor_commission = ${p.vendorCommission || null},
          shipping_fees = ${p.shippingFees || null}
        WHERE id = ${p.id}
      `;
      return res.status(200).json({ success: true });
    } catch (err) {
      return res.status(500).json({ error: `Update failed: ${err.message}` });
    }
  }

  // ── DELETE: remove product ──
  if (method === "DELETE") {
    const id = req.query.id;
    if (!id) return res.status(400).json({ error: "Missing id parameter" });
    try {
      await sql`DELETE FROM products WHERE id = ${id}`;
      return res.status(200).json({ success: true });
    } catch (err) {
      return res.status(500).json({ error: `Delete failed: ${err.message}` });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
