export function Product() {
  return (
    <div className="product-card">
      <img
        src="https://png.pngtree.com/png-clipart/20240728/original/pngtree-delicious-slice-of-pizza-in-high-quality-png-image_15652562.png"
        alt="Pizza Slice"
      />
      <h3>Italian Pizza Slice</h3>
      <p>$100</p>
      <button style={{ backgroundColor: "red", color: "white", padding: "10px", borderRadius: "10px" }}>
        Add to Cart
      </button>
    </div>
  );
}

export default function ProductCard() {
  return (
    <section className="ProductCard text-lg font-semibold p-4 text-center">
      <h1>Our Products</h1>
      <div className="product-container">
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </div>
    </section>
  );
}
