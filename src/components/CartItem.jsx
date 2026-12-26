import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { removeItem, updateQuantity } from "../features/cart/CartSlice";
import { useState } from "react";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <div className="empty-icon"><ShoppingBag size={34} /></div>
          <p className="eyebrow">YOUR BASKET</p>
          <h1>Your cart is waiting for a little green.</h1>
          <p>Explore the nursery and find a plant that feels like home.</p>
          <Link className="button" to="/plants">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="page-heading cart-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>Shopping Cart</h1>
        <p>{itemCount} {itemCount === 1 ? "item" : "items"} selected for your space.</p>
      </div>

      <div className="cart-layout">
        <section className="cart-list" aria-label="Cart items">
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product-info">
                <h2>{item.name}</h2>
                <p>${item.price.toFixed(2)} each</p>
                <button className="remove-button" onClick={() => dispatch(removeItem(item.id))} type="button">
                  <Trash2 size={15} /> Remove
                </button>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                <button type="button" aria-label="Decrease quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}><Minus size={15} /></button>
                <span>{item.quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}><Plus size={15} /></button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
          <Link className="continue-link" to="/plants">← Continue Shopping</Link>
        </section>

        <aside className="order-summary">
          <p className="eyebrow">ORDER SUMMARY</p>
          <h2>Order total</h2>
          <div className="summary-line"><span>Items ({itemCount})</span><span>${total.toFixed(2)}</span></div>
          <div className="summary-line"><span>Delivery</span><span>Calculated later</span></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <button className="button checkout-button" type="button" onClick={() => setShowCheckoutMessage(true)}>Checkout</button>
          {showCheckoutMessage && <p className="checkout-message" role="status">Coming Soon! Checkout will be available shortly.</p>}
          <p className="secure-note">Thank you for supporting greener spaces.</p>
        </aside>
      </div>
    </main>
  );
}