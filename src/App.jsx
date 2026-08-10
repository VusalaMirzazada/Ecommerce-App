import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./features/auth/AuthContext";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import LoginPage from "./features/auth/LoginPage";
import Products from "./features/products/Products";
import CartPage from "./features/cart/CartPage";
import { CartProvider } from "./features/cart/CartContext";

function Navigation() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav>
      <Link to="/">Məhsullar</Link>
      {" | "}
      <Link to="/cart">Səbət</Link>
      {" | "}
      {isAuthenticated ? (
        <button onClick={logout}>Çıxış</button>
      ) : (
        <Link to="/login">Giriş</Link>
      )}
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navigation />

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
          </Routes>
        </BrowserRouter>
      </CartProvider>  
    </AuthProvider>
  );
}

export default App;