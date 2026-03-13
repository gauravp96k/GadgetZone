import React from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
      alert("Please login to add items to cart");
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart/add", {
        productId: product._id,
        quantity: 1
      });
      alert("Added to cart!");
      // Trigger navbar update
      window.dispatchEvent(new Event("storage"));
      window.location.reload();
    } catch (err) {
      alert("Error adding to cart");
      console.error(err);
    }
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
      alert("Please login to buy");
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart/add", {
        productId: product._id,
        quantity: 1
      });
      navigate("/cart");
    } catch (err) {
      alert("Error processing request");
      console.error(err);
    }
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition block"
    >
      <img
        src={product.image}
        alt={product.name}
       className="w-full h-32 object-contain rounded mb-2 bg-gray-100"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-2xl font-bold text-blue-600 mb-4">₹{product.price}</p>
        
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition"
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
          >
            Buy Now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;