import "./App.css";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./features/auth/AuthContext";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import LoginPage from "./features/auth/LoginPage";
import Products from "./features/products/Products";
import CartPage from "./features/cart/CartPage";
import { CartProvider } from "./features/cart/CartContext";
import AdminPage from "./features/products/AdminPage";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFoundPage from "./components/NotFoundPage";
import { ProductsProvider } from "./features/products/ProductsContext";

function Navigation() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="navbar__brand">🛒 Shop</div>
      <div className="navbar__links">
        <Link to="/">Məhsullar</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/cart">Səbət</Link>
        {isAuthenticated ? (
          <button className="navbar__logout" onClick={handleLogout}>Çıxış</button>
        ) : (
          <Link to="/login">Giriş</Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ProductsProvider>
            <Navigation />

            <ErrorBoundary>
              <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Products />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </ErrorBoundary>
          </ProductsProvider>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;