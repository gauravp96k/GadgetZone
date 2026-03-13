import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login to add items to cart");
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart/add", {
        productId: product._id,
        quantity: 1,
      });
      alert("Added to cart!");
      window.location.reload();
    } catch (err) {
      alert("Error adding to cart");
      console.error(err);
    }
  };

  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login to buy");
      navigate("/login");
      return;
    }

    // Store product for checkout
    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify([{ product, quantity: 1 }])
    );
    navigate("/checkout");
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!product) {
    return <div className="p-6">Product not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">Category: {product.category}</p>

          <div className="mb-6">
            <p className="text-4xl font-bold text-blue-600">₹{product.price}</p>
          </div>

          {/* Specs */}
          {product.specs && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Specifications:</h3>
              <div className="bg-gray-100 p-4 rounded">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1 border-b">
                    <span className="font-semibold capitalize">{key}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <div className="mb-6">
            <p className="text-green-600 font-semibold">
              {product.stock > 0 ? `In Stock: ${product.stock} units` : "Out of Stock"}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition text-lg font-semibold"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition text-lg font-semibold"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;