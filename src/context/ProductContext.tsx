import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Product, UserRole } from "../lib/types";
import { categories } from "../data/products";
import {
  apiGetProducts,
  apiSaveProduct,
  apiUpdateProduct,
  apiDeleteProduct,
  apiGetSellers,
  apiSaveSeller,
  checkApiAvailable,
} from "../lib/api";

interface ProductContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getByCategory: (categoryId: string) => Product[];
  getBySeller: (userId: string) => Product[];
  getByRole: (role: UserRole) => Product[];
  getBestsellers: () => Product[];
  getNewArrivals: () => Product[];
  getById: (id: string) => Product | undefined;
  getBySlug: (slug: string) => Product | undefined;
  allColors: string[];
  allMaterials: string[];
  allSizes: string[];
  sellers: SellerMeta[];
  registerSeller: (meta: SellerMeta) => void;
  isOnline: boolean;
}

const ProductContext = createContext<ProductContextValue | null>(null);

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

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota exceeded */
  }
}

export interface SellerMeta {
  userId: string;
  role: UserRole;
  sellerName: string;
  avatarColor: string;
  initials: string;
  location: string;
}

const SELLERS_KEY = "mboppishop-sellers";
const PRODUCTS_KEY = "mboppishop-products";

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(PRODUCTS_KEY, [])
  );
  const [sellers, setSellers] = useState<SellerMeta[]>(() =>
    loadFromStorage<SellerMeta[]>(SELLERS_KEY, [])
  );
  const [isOnline, setIsOnline] = useState(false);

  // ── On mount: try to fetch from API ──
  useEffect(() => {
    (async () => {
      const available = await checkApiAvailable();
      setIsOnline(available);

      if (available) {
        // Fetch products from database
        const apiProducts = await apiGetProducts();
        if (apiProducts && apiProducts.length > 0) {
          setProducts(apiProducts);
          saveToStorage(PRODUCTS_KEY, apiProducts);
        }

        // Fetch sellers from database
        const apiSellers = await apiGetSellers();
        if (apiSellers && apiSellers.length > 0) {
          const typedSellers = apiSellers as SellerMeta[];
          setSellers(typedSellers);
          saveToStorage(SELLERS_KEY, typedSellers);
        }
      }
    })();
  }, []);

  // ── Persist to localStorage on change ──
  useEffect(() => {
    saveToStorage(PRODUCTS_KEY, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(SELLERS_KEY, sellers);
  }, [sellers]);

  const registerSeller = useCallback((meta: SellerMeta) => {
    setSellers((prev) => {
      if (prev.some((s) => s.userId === meta.userId)) return prev;
      return [...prev, meta];
    });
    // Also save to API if online
    apiSaveSeller(meta);
  }, []);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [...prev, product]);
    // Also save to API if online
    apiSaveProduct(product);
  }, []);

  const updateProduct = useCallback((id: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
    // Also update in API if online
    apiUpdateProduct({ id, ...data });
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Also delete from API if online
    apiDeleteProduct(id);
  }, []);

  const getByCategory = useCallback(
    (categoryId: string) => products.filter((p) => p.categoryId === categoryId),
    [products]
  );

  const getBySeller = useCallback(
    (userId: string) => products.filter((p) => p.sellerId === userId),
    [products]
  );

  const getByRole = useCallback(
    (role: UserRole) => {
      const sellerIds = sellers
        .filter((s) => s.role === role)
        .map((s) => s.userId);
      return products.filter((p) => sellerIds.includes(p.sellerId));
    },
    [products, sellers]
  );

  const getBestsellers = useCallback(
    () => products.filter((p) => p.isBestseller),
    [products]
  );

  const getNewArrivals = useCallback(
    () => products.filter((p) => p.isNew),
    [products]
  );

  const getById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  const getBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug),
    [products]
  );

  const allColors = Array.from(new Set(products.flatMap((p) => p.colors)));
  const allMaterials = Array.from(
    new Set(products.map((p) => p.materials.split(",")[0].trim()).filter(Boolean))
  );
  const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes || [])));

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getByCategory,
        getBySeller,
        getByRole,
        getBestsellers,
        getNewArrivals,
        getById,
        getBySlug,
        allColors,
        allMaterials,
        allSizes,
        sellers,
        registerSeller,
        isOnline,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
}

// Re-export categories for convenience
export { categories };
