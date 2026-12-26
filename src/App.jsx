import { Routes, Route, Link } from "react-router-dom";
import { ArrowRight, Leaf, Sprout } from "lucide-react";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import "./App.css";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-brand-icon"><Leaf size={25} /></div>
          <p className="eyebrow">A BREATH OF FRESH AIR</p>
          <h1>Paradise Nursery</h1>
          <p className="hero-copy">
            Make room for a little more nature. Discover beautiful houseplants
            chosen to bring warmth, calm, and life to your home.
          </p>
          <Link className="button hero-button" to="/plants">Get Started <ArrowRight size={17} /></Link>
          <div className="hero-note"><Sprout size={16} /> Find the right plant for your space</div>
        </div>
      </section>
      <section className="home-intro">
        <p className="eyebrow">GROW AT YOUR OWN PACE</p>
        <h2>Good things grow here.</h2>
        <p>From easy-care favourites to statement foliage, find a green companion that fits your lifestyle.</p>
        <Link className="text-link" to="/about">Learn about Paradise Nursery →</Link>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="site-footer">© {new Date().getFullYear()} Paradise Nursery. Grow something beautiful.</footer>
    </div>
  );
}