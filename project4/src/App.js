// App.jsx
import "./App.css";
import ProductList from "./ProductList";

function App() {
  // Static product data
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 120,
      image: "https://via.placeholder.com/150",
      inStock: true,
      isFeatured: true,
    },
    {
      id: 2,
      name: "Headphones",
      price: 80,
      image: "https://via.placeholder.com/150",
      inStock: false,
      isFeatured: false,
    },
    {
      id: 3,
      name: "Mouse",
      price: 40,
      image: "",
      inStock: true,
      isFeatured: false,
    },
  ];

  return (
    <div>
      <h1>Product Showcase</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;

