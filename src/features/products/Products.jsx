import { useCart } from "../cart/CartContext";
import { useProducts } from "./ProductsContext";

function Products() {
  const { addItem } = useCart();
  const { products, loading, error } = useProducts();

if (loading) return <p className="state-message">Yüklənir...</p>;

return (
  <div className="page">
    <h1>Məhsullar</h1>
    {error && <p className="field-error">{error}</p>}
    <div className="product-grid">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <div className="product-card__name">{product.name}</div>
          <div className="product-card__price">{product.price} AZN</div>
          <button className="btn btn--primary" onClick={() => addItem(product)}>
            Səbətə əlavə et
          </button>
        </div>
      ))}
    </div>
  </div>
);
}

export default Products;