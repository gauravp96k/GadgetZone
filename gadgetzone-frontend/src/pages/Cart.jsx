import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setCart(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await api.post("/cart/remove", { productId });
      await fetchCart();
      // Force navbar to update by triggering a storage event
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      alert("Error removing item");
    }
  };

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await api.post("/cart/update", { productId, quantity: newQuantity });
      await fetchCart();
      // Update navbar cart count
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      alert("Error updating quantity");
    }
  };

  const handleCheckout = () => {
    // Prepare checkout data
    const checkoutProducts = cart.products.map((item) => ({
      product: item.productId,
      quantity: item.quantity,
    }));

    localStorage.setItem("checkoutProduct", JSON.stringify(checkoutProducts));
    navigate("/checkout");
  };

  const calculateTotal = () => {
    if (!cart || !cart.products) return 0;
    return cart.products.reduce((sum, item) => {
      return sum + (item.productId?.price || 0) * item.quantity;
    }, 0);
  };

  if (loading) {
    return <div className="p-6">Loading cart...</div>;
  }

  if (!cart || !cart.products || cart.products.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <button
          onClick={() => navigate("/home")}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">My Cart</h2>

      <div className="space-y-4">
        {cart.products.map((item) => (
          <div
            key={item.productId?._id}
            className="flex items-center justify-between bg-white p-4 rounded shadow"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.productId?.image || "/placeholder.png"}
                alt={item.productId?.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold">{item.productId?.name}</h3>
                <p className="text-gray-600">₹{item.productId?.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleQuantityChange(item.productId._id, item.quantity - 1)
                  }
                  className="bg-gray-300 px-2 py-1 rounded"
                >
                  -
                </button>
                <span className="px-4">{item.quantity}</span>
                <button
                  onClick={() =>
                    handleQuantityChange(item.productId._id, item.quantity + 1)
                  }
                  className="bg-gray-300 px-2 py-1 rounded"
                >
                  +
                </button>
              </div>

              <p className="font-semibold w-24 text-right">
                ₹{(item.productId?.price || 0) * item.quantity}
              </p>

              <button
                onClick={() => handleRemove(item.productId._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white p-4 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Total:</h3>
          <p className="text-2xl font-bold text-blue-600">₹{calculateTotal()}</p>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;