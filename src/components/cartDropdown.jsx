function CartDropdown({ cart, clearCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-dropdown">
      {cart.length === 0 ? (
        <>
          <div className="cart-items">Shop to add items to cart!</div>
          <div className="line"></div>
          <div className="cart-total">
            <strong>Total:</strong> ${total.toFixed(2)}
          </div>
          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </>
      ) : (
        <>
          <ul className="cart-items">
            {cart.map((item) => (
              <div className="item-in-cart" key={item.id}>
                <div className="cart-item-details">
                  <span className="cart-item-name">
                    <strong>{item.name}</strong>
                  </span>
                  <span className="cart-item-price">
                    ${item.price.toFixed(2)} x {item.qty}
                  </span>
                </div>
                <img
                  src={item.img}
                  alt={item.name}
                  className="cart-item-image"
                ></img>
              </div>
            ))}
          </ul>
          <div className="line"></div>
          <div className="cart-total">
            <strong>Total: $</strong>
            {total.toFixed(2)}
          </div>
          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default CartDropdown;
