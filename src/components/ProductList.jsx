import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../features/cart/CartSlice";
import { plantCategories } from "../data/plants";
import { Check, ShoppingBag } from "lucide-react";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const addedIds = new Set(cartItems.map((item) => item.id));

  return (
    <main className="catalog-page">
      <div className="page-heading">
        <p className="eyebrow">FIND YOUR NEW FAVOURITE</p>
        <h1>Plants for every space</h1>
        <p>Explore our collection and bring a little more green into your home.</p>
      </div>

      {plantCategories.map((category) => (
        <section className="plant-category" key={category.id}>
          <div className="category-heading">
            <div><h2>{category.title}</h2><p>{category.subtitle}</p></div>
            <span>{category.plants.length} plants</span>
          </div>
          <div className="plant-grid">
            {category.plants.map((plant) => {
              const isAdded = addedIds.has(plant.id);
              return (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="plant-card-body">
                    <p className="plant-category-label">{category.title}</p>
                    <h3>{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <div className="plant-card-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button
                        className={isAdded ? "button button-added" : "button"}
                        type="button"
                        disabled={isAdded}
                        onClick={() => dispatch(addItem(plant))}
                      >
                        {isAdded ? <><Check size={16} /> Added</> : <><ShoppingBag size={16} /> Add to Cart</>}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}