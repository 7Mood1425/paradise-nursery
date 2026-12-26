import { Link, NavLink } from "react-router-dom";
import { Leaf, ShoppingBasket } from "lucide-react";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Paradise Nursery home">
        <span className="brand-mark"><Leaf size={22} /></span>
        <span>Paradise <strong>Nursery</strong></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink className="cart-nav" to="/cart">
          <ShoppingBasket size={19} /> Cart
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}