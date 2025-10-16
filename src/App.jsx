import { useState } from "react";
import "./App.css";

export default function App() {
  // Product list
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "₹55,000",
      shortDesc: "Powerful and portable device",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
      fullDesc:
        "This laptop is equipped with an Intel i5 processor, 8GB RAM, and 512GB SSD. Ideal for students handling research, programming, and entertainment.",
    },
    {
      id: 2,
      name: "Phone",
      price: "₹24,999",
      shortDesc: "Latest smartphone with great features",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80",
      fullDesc:
        "This smartphone features a high-resolution display, fast processor, and excellent camera. Perfect for daily use, gaming, and photography.",
    },
    {
      id: 3,
      name: "Tablet",
      price: "₹18,000",
      shortDesc: "Lightweight and versatile tablet",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
      fullDesc:
        "A perfect device for reading, browsing, and entertainment. 10-inch display, 64GB storage, and long battery life.",
    },
  ];

  // useState hook for pop-up visibility
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <h2>🛍️ KL University Online Store</h2>
      <p>Click any product to view full details.</p>

      {/* Product list */}
      <div className="product-list">
        {products.map((p) => (
          <div
            key={p.id}
            className="product-card"
            onClick={() => setSelectedProduct(p)}
          >
            <img src={p.image} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* Product detail pop-up */}
      {selectedProduct && (
        <div className="popup">
          <div className="popup-content fade-in">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✖
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="popup-img"
            />
            <h2>{selectedProduct.name}</h2>
            <p>
              <strong>Price:</strong> {selectedProduct.price}
            </p>
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}
