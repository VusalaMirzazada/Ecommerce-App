import { useState } from "react";
import { useProducts } from "./useProducts";

function AdminPage() {
  const { products, loading, error, addProduct, deleteProduct, updateProduct } = useProducts();

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!newName || !newPrice) return;
    addProduct(newName, newPrice);
    setNewName("");
    setNewPrice("");
  }

  function startEdit(product) {
    setEditingId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
  }

  function saveEdit(id) {
    updateProduct(id, editName, editPrice);
    setEditingId(null);
  }

  if (loading) return <p>Yüklənir...</p>;

  return (
    <div>
      <h1>Admin -- Məhsul idarəetməsi</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleAdd}>
        <input
          placeholder="Məhsul adı"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          placeholder="Qiymət"
          type="number"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <button type="submit">Məhsul əlavə et</button>
      </form>

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {editingId === product.id ? (
              <>
                <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
                <button onClick={() => saveEdit(product.id)}>Yadda saxla</button>
                <button onClick={() => setEditingId(null)}>Ləğv et</button>
              </>
            ) : (
              <>
                {product.name} - {product.price} AZN
                <button onClick={() => startEdit(product)}>Redaktə et</button>
                <button onClick={() => deleteProduct(product.id)}>Sil</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminPage;