function ProductCard({ id, name, category, price, img, addToCart }) {
  return (
    <div className="product" data-id={id} data-category={category}>
      <div className="prodImgWBtn">
        <img src={img} alt={name} />
        <button
          className="add-cart-btn"
          onClick={() => addToCart({ id, name, price, img })}
        >
          ADD TO CART
        </button>
      </div>
      <p className="itemCat">{category}</p>
      <h3 className="itemTitle">{name}</h3>
      <p className="itemPrice">${price.toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;
