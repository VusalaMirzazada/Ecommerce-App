import { useState } from "react";
import { useProducts } from "./ProductsContext";

function AdminPage() {
  const { products, loading, error, addProduct, deleteProduct, updateProduct } = useProducts();

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [formError, setFormError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) {
      setFormError("Məhsul adı boş ola bilməz");
      return;
    }
    if (!newPrice || Number(newPrice) <= 0) {
      setFormError("Qiymət 0-dan böyük olmalıdır");
      return;
    }
    setFormError("");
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

  if (loading) return <p className="state-message">Yüklənir...</p>;

  return (
    <div className="page">
      <h1>Admin -- Məhsul idarəetməsi</h1>
      {error && <p className="field-error">{error}</p>}

      <form className="inline-form" onSubmit={handleAdd}>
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
        <button type="submit" className="btn btn--primary">Əlavə et</button>
      </form>

      {formError && <p className="field-error">{formError}</p>}

      <div className="admin-list">
        {products.map((product) => (
          <div className="admin-row" key={product.id}>
            {editingId === product.id ? (
              <>
                <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
                <button className="btn btn--primary" onClick={() => saveEdit(product.id)}>Yadda saxla</button>
                <button className="btn" onClick={() => setEditingId(null)}>Ləğv et</button>
              </>
            ) : (
              <>
                <span className="admin-row__name">{product.name}</span>
                <span className="admin-row__price">{product.price} AZN</span>
                <button className="btn" onClick={() => startEdit(product)}>Redaktə et</button>
                <button className="btn btn--danger" onClick={() => deleteProduct(product.id)}>Sil</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPage;