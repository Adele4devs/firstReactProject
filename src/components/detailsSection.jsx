import React from "react";

function AboutSection({
  product = {
    id: "pet-samurai",
    name: "Samurai King Resting",
    category: "Pets",
    price: 1000,
    img: "../assets/pet-photo-1.jpg",
  },
  addToCart = () => {},
}) {
  return (
    <>
      <section>
        <div
          className="description-container"
          data-name={product.name}
          data-category={product.category}
          data-img={product.img}
          data-price={product.price}
          data-id={product.id}
        >
          <h3 className="item-description">{product.name}</h3>
          <button
            type="button"
            className="add-cart-btn"
            id="desktopbtn"
            onClick={() => addToCart(product)}
          >
            ADD TO CART
          </button>
        </div>

        <div className="photo-of-day">
          <img src={product.img} alt={product.name} />
          <span className="photo-overlay">Photo of the day</span>
        </div>

        {/* mobile add button (styled by your CSS) */}
        <button
          type="button"
          className="add-cart-btn"
          id="mobilebtn"
          onClick={() => addToCart(product)}
        >
          ADD TO CART
        </button>
      </section>

      <div className="about-and-recommend">
        <div className="about-samurai">
          <h4>About the {product.name}</h4>
          <h4 id="pets-heading">{product.category}</h4>
          <p>
            So how did the classical Latin become so incoherent? According to
            McClintock, a 15th century typesetter likely scrambled part of
            Cicero's De Finibus in order to provide placeholder text to mockup
            various fonts for a type specimen book. So how did the classical
            Latin become so incoherent? According to McClintock, a 15th century
            typesetter likely scrambled part of Cicero's De Finibus in order to
            provide placeholder
          </p>
          <br />
          <p>
            text to mockup various fonts for a type specimen book. So how did
            the classical Latin become so incoherent? According to McClintock.
          </p>
        </div>

        <div className="recommend-container">
          <h4>People also buy</h4>
          <div className="recommend-photos">
            <img src="./assets/photo1.jpg" alt="Yellow wall" />
            <img src="./assets/photo2.jpg" alt="Window sill and flower" />
            <img src="./assets/photo3.jpg" alt="Egg balloon" />
          </div>
          <div className="details">
            <h4>Details</h4>
            <p>Size: 1020 x 1020 pixel</p>
            <p>Size: 15 mb</p>
          </div>
        </div>
      </div>

      <div className="line"></div>
    </>
  );
}

export default AboutSection;
