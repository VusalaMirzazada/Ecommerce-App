import { useCart } from "./CartContext";

function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Səbətim</h1>
        <p className="state-message">Səbətiniz boşdur</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Səbətim</h1>
      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-row" key={item.id}>
            <span className="cart-row__name">{item.name}</span>
            <span className="cart-row__price">{item.price} AZN</span>
            <input
              className="cart-row__qty"
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
            />
            <button className="btn btn--danger" onClick={() => removeItem(item.id)}>Sil</button>
          </div>
        ))}
      </div>
      <p className="cart-total">Ümumi: {totalPrice} AZN</p>
      <button className="btn" onClick={clearCart}>Səbəti təmizlə</button>
    </div>
  );
}

export default CartPage;