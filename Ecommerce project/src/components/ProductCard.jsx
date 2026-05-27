// components/ProductCard.js

import React, { useState } from "react";

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    setAdded(true);
  };

  const removeFromCart = () => {
    setAdded(false);
  };

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      {!added ? (
        <button onClick={addToCart}>Add to Cart</button>
      ) : (
        <button className="remove-btn" onClick={removeFromCart}>
          Remove from Cart
        </button>
      )}
    </div>
  );
}

export default ProductCard;