import { useState } from "react";
import Header from "./components/header";
import AboutSection from "./components/detailsSection";
import FilterSidebar from "./components/filterSidebar";
import ProductCard from "./components/productCard";
import MobileFilterDialog from "./components/filterDialog";
import PagingSect from "./components/pagingSect";
import "./index.css";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceFilter, setPriceFilter] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  const products = [
    {
      id: "pic1",
      name: "Red Bench",
      category: "People",
      price: 3.98,
      img: "./assets/pic1.jpg",
    },
    {
      id: "pic2",
      name: "Egg Balloon",
      category: "Food",
      price: 93.98,
      img: "./assets/pic2.jpg",
    },
    {
      id: "pic3",
      name: "Man",
      category: "People",
      price: 100,
      img: "./assets/pic3.jpg",
    },
    {
      id: "pic4",
      name: "Architecture",
      category: "Landmarks",
      price: 101,
      img: "./assets/pic4.jpg",
    },
    {
      id: "pic5",
      name: "Yellow Building",
      category: "Landmarks",
      price: 120,
      img: "./assets/pic5.jpg",
    },
    {
      id: "pic6",
      name: "Window Pane",
      category: "Nature",
      price: 250,
      img: "./assets/pic6.jpg",
    },
  ];

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const clearCart = () => setCart([]);

  // Apply filters
  const filteredProducts = products.filter((p) => {
    const filteredCats =
      selectedCategories.length === 0 ||
      selectedCategories.includes(p.category);

    const filteredPrice =
      priceFilter.length === 0 ||
      priceFilter.some((filter) => {
        if (filter === "under20") return p.price < 20;
        if (filter === "20to100") return p.price >= 20 && p.price <= 100;
        if (filter === "101to200") return p.price >= 101 && p.price <= 200;
        if (filter === "over200") return p.price > 200;
      });
    return filteredCats && filteredPrice;
  });

  return (
    <div>
      <Header cart={cart} clearCart={clearCart} />
      <AboutSection />

      {/* Filter title */}
      <div className="row-filter">
        <h4 className="filter-title">
          <b>Photography</b> / Premium Photos
        </h4>
        <div>
          <button className="openFilter" id="openFilter">
            Filter
          </button>
          <button className="priceFilter1" id="priceFilter1">
            Price
          </button>
        </div>
        {/*filter diaog btn*/}
        <button
          className="hmbrg-btn"
          aria-label="open-filters"
          onClick={() => setShowFilter(!showFilter)}
        >
          <span>
            <img src="./assets/Vector.png" alt="hamburger-button" />
          </span>
          <span>
            <img src="./assets/Vector.png" alt="hamburger-button" />
          </span>
          <span>
            <img src="./assets/Vector.png" alt="hamburger-button" />
          </span>
        </button>
        <MobileFilterDialog
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
        />
      </div>

      <div className="sidebar-container">
        {/* Desktop Sidebar */}
        <FilterSidebar
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
        />

        {/* Products */}
        <main className="photoGridCards">
          {filteredProducts.length === 0 ? (
            <p>No products match your filter.</p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                addToCart={addToCart}
              />
            ))
          )}
        </main>
      </div>

      <PagingSect />
    </div>
  );
}

export default App;
