import { useCart } from "../cart/CartContext";

const mockProducts = [
  { id: 1, name: "Noutbuk", price: 1200 },
  { id: 2, name: "Qulaqlıq", price: 80 },
  { id: 3, name: "Siçan", price: 25 },
  { id: 4, name: "Klaviatura", price: 45 },
];

function Products() {
  const { addItem } = useCart();

  return (
    <div>
      <h1>Məhsullar</h1>
      <ul>
        {mockProducts.map((product) => (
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