import { useState } from "react";
import CartDropdown from "./cartDropdown";

function Header({ cart, clearCart }) {
  const [showCart, setShowCart] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="header">
      <div className="logo">
        <img src="./assets/brandlogo.png" alt="logo" />
      </div>
      <div className="cart-container">
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          <img src="./assets/cartlogo.png" alt="cart" />
          <span className="cart-badge">{cartCount}</span>
        </button>
        {showCart && <CartDropdown cart={cart} clearCart={clearCart} />}
      </div>
    </header>
  );
}

export default Header;
