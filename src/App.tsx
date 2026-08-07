import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { CurrencyProvider } from "./context/CurrencyContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ProductProvider } from "./context/ProductContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Creators from "./pages/Creators";
import SellerProfile from "./pages/SellerProfile";
import Checkout from "./pages/Checkout";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Account from "./pages/Account";
import SellerDashboard from "./pages/SellerDashboard";
import SellerProducts from "./pages/SellerProducts";
import SellerOrders from "./pages/SellerOrders";
import SellerSettings from "./pages/SellerSettings";
import SebPay from "./pages/SebPay";
import Admin from "./pages/Admin";
import Vitrine from "./pages/Vitrine";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CurrencyProvider>
          <ProductProvider>
          <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/boutique" element={<Shop />} />
                <Route path="/boutique/:categorySlug" element={<Shop />} />
                <Route path="/produit/:slug" element={<ProductDetail />} />
                <Route path="/createurs" element={<Creators />} />
                <Route path="/vitrine" element={<Vitrine />} />
                <Route path="/createur/:id" element={<SellerProfile />} />
                <Route path="/panier" element={<Checkout />} />
                <Route path="/favoris" element={<Favorites />} />
                <Route path="/a-propos" element={<About />} />
                <Route path="/connexion" element={<Login />} />
                <Route path="/inscription" element={<Register />} />
                <Route path="/compte" element={<ProtectedRoute><Account /></ProtectedRoute>} />
                <Route path="/sebpay" element={<SebPay />} />
                <Route path="/admin" element={<Admin />} />
                {/* Seller routes */}
                <Route path="/vendeur" element={<ProtectedRoute roles={["seller", "boutique", "vendor"]}><SellerDashboard /></ProtectedRoute>} />
                <Route path="/vendeur/produits" element={<ProtectedRoute roles={["seller", "boutique", "vendor"]}><SellerProducts /></ProtectedRoute>} />
                <Route path="/vendeur/commandes" element={<ProtectedRoute roles={["seller", "boutique", "vendor"]}><SellerOrders /></ProtectedRoute>} />
                <Route path="/vendeur/parametres" element={<ProtectedRoute roles={["seller", "boutique", "vendor"]}><SellerSettings /></ProtectedRoute>} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <CartDrawer />
          <Toast />
        </BrowserRouter>
          </CartProvider>
          </ProductProvider>
        </CurrencyProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
