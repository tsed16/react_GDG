function ProductCard({ product }) {
  const { name, price, image, inStock, isFeatured } = product;

  return (
    <div className={`product-card ${!inStock ? "out-of-stock" : ""}`}>
      {/* Render image only if it exists */}
      {image && <img src={image} alt={name} />}

      <h2>{name}</h2>
      <p>Price: ${price}</p>

      {/* Conditional labels */}
      {!inStock && <span className="badge">Out of Stock</span>}
      {isFeatured && <span className="featured">Featured</span>}

      {/* Premium product condition */}
      {price > 100 && <p className="premium">Premium Product</p>}
    </div>
  );
}

export default ProductCard;