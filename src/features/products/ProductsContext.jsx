import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const ProductsContext = createContext();
const API_URL = "https://ecommerce-app-vfmw.onrender.com/products";

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { isTokenValid, logout } = useAuth();
  const navigate = useNavigate();

  function checkTokenOrRedirect() {
    if (!isTokenValid()) {
      logout();
      navigate("/login", { replace: true });
      return false;
    }
    return true;
  }

  useEffect(() => {
    if (!checkTokenOrRedirect()) return;

    fetch(API_URL)
      .then((res) => {
        if (res.status === 401) throw new Error("UNAUTHORIZED");
        if (!res.ok) throw new Error("Məhsullar yüklənə bilmədi!");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.message === "UNAUTHORIZED") {
          logout();
          navigate("/login", { replace: true });
          return;
        }
        setError("Məhsullar yüklənə bilmədi!");
        setLoading(false);
      });
  }, []);

  function addProduct(name, price) {
    if (!checkTokenOrRedirect()) return;

    const tempId = "temp-" + Date.now();
    const newProduct = { id: tempId, name, price: Number(price) };

    setProducts((prev) => [...prev, newProduct]);

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Məhsul əlavə edilə bilmədi!");
        return res.json();
      })
      .then((savedProduct) => {
        setProducts((prev) => prev.map((p) => (p.id === tempId ? savedProduct : p)));
      })
      .catch(() => {
        setProducts((prev) => prev.filter((p) => p.id !== tempId));
        setError("Məhsul əlavə edilə bilmədi!");
      });
  }

  function deleteProduct(id) {
    if (!checkTokenOrRedirect()) return;

    const previousProducts = products;
    setProducts((prev) => prev.filter((p) => p.id !== id));

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
      })
      .catch(() => {
        setProducts(previousProducts);
        setError("Məhsul silinə bilmədi!");
      });
  }

  function updateProduct(id, name, price) {
    if (!checkTokenOrRedirect()) return;

    const previousProducts = products;
    const updatedProduct = { id, name, price: Number(price) };

    setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)));

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedProduct),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
      })
      .catch(() => {
        setProducts(previousProducts);
        setError("Məhsul yenilənə bilmədi!");
      });
  }

  const value = { products, loading, error, addProduct, deleteProduct, updateProduct };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  return useContext(ProductsContext);
}