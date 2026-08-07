import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { User, UserRole } from "../lib/types";
import { apiLogin, apiRegister, checkApiAvailable } from "../lib/api";

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  country: string;
  boutiqueName?: string;
  ownerContact?: string;
  boutiqueLocation?: string;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<User | null>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isOnline: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ── Generate affiliation code (fallback) ──
function generateAffiliationCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "MBP-";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// ── Fallback mock user database (used when API is offline) ──
interface MockUser extends User {
  password: string;
}

const mockUsers: MockUser[] = [
  {
    id: "user-1",
    email: "emilie@example.com",
    name: "Émilie Renard",
    role: "customer",
    avatarColor: "#b8552f",
    initials: "ÉR",
    joinedDate: "2023-03-15",
    country: "FR",
    password: "demo123",
  },
  {
    id: "user-2",
    email: "thomas@example.com",
    name: "Thomas Dupont",
    role: "customer",
    avatarColor: "#5c4a32",
    initials: "TD",
    joinedDate: "2023-06-22",
    country: "CA",
    password: "demo123",
  },
  {
    id: "seller-1",
    email: "atelier@lumiere.fr",
    name: "Atelier Lumière",
    role: "seller",
    sellerId: "atelier-lumiere",
    avatarColor: "#b8552f",
    initials: "AL",
    joinedDate: "2019-01-10",
    country: "FR",
    password: "demo123",
  },
  {
    id: "seller-2",
    email: "contact@studiomarais.fr",
    name: "Studio Marais",
    role: "seller",
    sellerId: "studio-marais",
    avatarColor: "#5c4a32",
    initials: "SM",
    joinedDate: "2018-05-01",
    country: "FR",
    password: "demo123",
  },
  {
    id: "boutique-1",
    email: "boutique@mboppishop.com",
    name: "La Maison Dorée",
    role: "boutique",
    sellerId: "maison-ceramique",
    avatarColor: "#c9a84c",
    initials: "MD",
    joinedDate: "2020-08-15",
    country: "FR",
    boutiqueName: "La Maison Dorée",
    ownerContact: "+33 6 12 34 56 78",
    boutiqueLocation: "Bordeaux, France",
    password: "demo123",
  },
  {
    id: "vendor-1",
    email: "vendeur@mboppishop.com",
    name: "Global Artisan",
    role: "vendor",
    sellerId: "or-et-argile",
    avatarColor: "#6b7c5e",
    initials: "GA",
    joinedDate: "2021-11-20",
    country: "MA",
    affiliationCode: "MBP-A7K9X2",
    password: "demo123",
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    loadFromStorage<User | null>("mboppishop-auth", null)
  );
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    checkApiAvailable().then(setIsOnline);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("mboppishop-auth", JSON.stringify(user));
    else localStorage.removeItem("mboppishop-auth");
  }, [user]);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      // Try API first
      if (isOnline) {
        const apiUser = await apiLogin(email, password);
        if (apiUser) {
          setUser(apiUser);
          return true;
        }
      }

      // Fallback to mock
      await new Promise((r) => setTimeout(r, 400));
      const found = mockUsers.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );
      if (found) {
        const { password: _, ...userData } = found;
        setUser(userData);
        return true;
      }
      return false;
    },
    [isOnline]
  );

  const register = useCallback(
    async (data: RegisterData): Promise<User | null> => {
      // Try API first
      if (isOnline) {
        const result = await apiRegister(data);
        if (result.user) {
          setUser(result.user);
          return result.user;
        }
        return null; // API responded but failed (e.g. email taken)
      }

      // Fallback to mock
      await new Promise((r) => setTimeout(r, 600));
      if (
        mockUsers.some(
          (u) => u.email.toLowerCase() === data.email.toLowerCase()
        )
      ) {
        return null; // email taken
      }

      const isSellerRole = ["seller", "boutique", "vendor"].includes(
        data.role
      );
      const newUser: User = {
        id: `user-${Date.now()}`,
        email: data.email,
        name: data.name,
        role: data.role,
        sellerId: isSellerRole ? `seller-${Date.now()}` : undefined,
        avatarColor: [
          "#b8552f",
          "#5c4a32",
          "#7c6f5b",
          "#6b7c5e",
          "#c9a84c",
          "#8b5e3c",
        ][Math.floor(Math.random() * 6)],
        initials: data.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2),
        joinedDate: new Date().toISOString().split("T")[0],
        country: data.country,
        boutiqueName: data.boutiqueName,
        ownerContact: data.ownerContact,
        boutiqueLocation: data.boutiqueLocation,
        affiliationCode:
          data.role === "vendor" ? generateAffiliationCode() : undefined,
      };

      mockUsers.push({ ...newUser, password: data.password });
      setUser(newUser);
      return newUser;
    },
    [isOnline]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        isOnline,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export type { RegisterData };
