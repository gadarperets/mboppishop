import type { Product, User } from "../lib/types";

const API_BASE = "/api";

// ── Flag: is the backend API available? ──
let _apiAvailable: boolean | null = null;

export async function checkApiAvailable(): Promise<boolean> {
  if (_apiAvailable !== null) return _apiAvailable;
  try {
    const res = await fetch(`${API_BASE}/products`, { method: "GET" });
    // 503 = no database configured, 200 = OK
    _apiAvailable = res.ok;
  } catch {
    _apiAvailable = false;
  }
  return _apiAvailable;
}

// ── Products API ──
export async function apiGetProducts(sellerId?: string): Promise<Product[] | null> {
  try {
    const url = sellerId
      ? `${API_BASE}/products?sellerId=${encodeURIComponent(sellerId)}`
      : `${API_BASE}/products`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export async function apiSaveProduct(product: Product): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function apiUpdateProduct(product: Partial<Product> & { id: string }): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/products`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function apiDeleteProduct(id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── Auth API ──
export async function apiLogin(email: string, password: string): Promise<User | null> {
  try {
    const res = await fetch(`${API_BASE}/auth?action=login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function apiRegister(data: {
  name: string;
  email: string;
  password: string;
  role: string;
  country: string;
  boutiqueName?: string;
  ownerContact?: string;
  boutiqueLocation?: string;
}): Promise<{ user: User | null; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/auth?action=register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) {
      return { user: null, error: result.error || "Registration failed" };
    }
    return { user: result };
  } catch {
    return { user: null, error: "Network error" };
  }
}

// ── Sellers API ──
export async function apiGetSellers(): Promise<unknown[] | null> {
  try {
    const res = await fetch(`${API_BASE}/sellers`);
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export async function apiSaveSeller(meta: {
  userId: string;
  role: string;
  sellerName: string;
  avatarColor: string;
  initials: string;
  location: string;
  bio?: string;
}): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/sellers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(meta),
    });
    return res.ok;
  } catch {
    return false;
  }
}
