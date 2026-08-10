import { useState, useEffect } from "react";

const API_URL = "http://localhost:3001/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Məhsullar yüklənə bilmədi.");
        setLoading(false);
      });
  }, []);

  function addProduct(name, price) {
    const tempId = "temp-" + Date.now();
    const newProduct = { id: tempId, name, price: Number(price) };

    setProducts((prev) => [...prev, newProduct]);

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    })
      .then((res) => res.json())
      .then((savedProduct) => {
        setProducts((prev) =>
          prev.map((p) => (p.id === tempId ? savedProduct : p))
        );
      })
      .catch(() => {
        setProducts((prev) => prev.filter((p) => p.id !== tempId));
        setError("Məhsul əlavə edilə bilmədi.");
      });
  }

  function deleteProduct(id) {
    const previousProducts = products;
    setProducts((prev) => prev.filter((p) => p.id !== id));

    fetch(`${API_URL}/${id}`, { method: "DELETE" }).catch(() => {
      setProducts(previousProducts);
      setError("Məhsul silinə bilmədi.");
    });
  }

  function updateProduct(id, name, price) {
    const previousProducts = products;
    const updatedProduct = { id, name, price: Number(price) };

    setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)));

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedProduct),
    }).catch(() => {
      setProducts(previousProducts);
      setError("Məhsul yenilənə bilmədi.");
    });
  }

  return { products, loading, error, addProduct, deleteProduct, updateProduct };
}