import { getSql, isDbAvailable } from "./_db.js";

export default async function handler(req, res) {
  if (!isDbAvailable()) {
    return res.status(503).json({ error: "DATABASE_URL not configured. See .env.example" });
  }

  try {
    const sql = getSql();

    await sql`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      password TEXT NOT NULL,
      country TEXT DEFAULT 'FR',
      avatar_color TEXT,
      initials TEXT,
      joined_date TEXT,
      seller_id TEXT,
      boutique_name TEXT,
      owner_contact TEXT,
      boutique_location TEXT,
      affiliation_code TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )`;

    await sql`CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT,
      name TEXT NOT NULL,
      category_id TEXT,
      price NUMERIC,
      old_price NUMERIC,
      image TEXT,
      photos TEXT,
      description TEXT,
      details TEXT,
      seller_id TEXT,
      rating NUMERIC DEFAULT 0,
      review_count INTEGER DEFAULT 0,
      stock INTEGER DEFAULT 0,
      tags TEXT,
      is_new BOOLEAN DEFAULT false,
      is_bestseller BOOLEAN DEFAULT false,
      materials TEXT,
      colors TEXT,
      sizes TEXT,
      warranty TEXT,
      vendor_commission NUMERIC,
      shipping_fees NUMERIC,
      created_at TIMESTAMP DEFAULT NOW()
    )`;

    await sql`CREATE TABLE IF NOT EXISTS sellers (
      user_id TEXT PRIMARY KEY,
      role TEXT,
      seller_name TEXT,
      avatar_color TEXT,
      initials TEXT,
      location TEXT,
      bio TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )`;

    await sql`CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      items TEXT,
      subtotal NUMERIC,
      shipping NUMERIC,
      total NUMERIC,
      status TEXT,
      payment_status TEXT,
      payment_method TEXT,
      shipping_address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      tracking_number TEXT
    )`;

    await sql`CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      product_id TEXT,
      author_name TEXT,
      author_initials TEXT,
      author_color TEXT,
      rating INTEGER,
      title TEXT,
      comment TEXT,
      date TEXT,
      verified BOOLEAN DEFAULT false,
      helpful INTEGER DEFAULT 0
    )`;

    return res.status(200).json({
      success: true,
      message: "Database initialized successfully!",
      tables: ["users", "products", "sellers", "orders", "reviews"],
    });
  } catch (err) {
    return res.status(500).json({ error: `Init failed: ${err.message}` });
  }
}
