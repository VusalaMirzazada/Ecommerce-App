import { useCart } from "./CartContext";

function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h1>Səbətim</h1>
        <p>Səbətiniz boşdur.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Səbətim</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price} AZN x{" "}
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              style={{ width: "50px" }}
            />
            <button onClick={() => removeItem(item.id)}>Sil</button>
          </li>
        ))}
      </ul>
      <p>Ümumi: {totalPrice} AZN</p>
      <button onClick={clearCart}>Səbəti təmizlə</button>
    </div>
  );
}

export default CartPage;