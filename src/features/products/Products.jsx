import { useCart } from "../cart/CartContext";
import { useProducts } from "./useProducts";

function Products() {
  const { addItem } = useCart();
  const { products, loading, error } = useProducts();

  if (loading) return <p>Yüklənir...</p>;

  return (
    <div>
      <h1>Məhsullar</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - {product.price} AZN
            <button onClick={() => addItem(product)}>Səbətə əlavə et</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;