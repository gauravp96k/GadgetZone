import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Payment = () => {
  const [products, setProducts] = useState([]);
  const [address, setAddress] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkoutProduct = localStorage.getItem("checkoutProduct");
    const shippingAddress = localStorage.getItem("shippingAddress");

    if (!checkoutProduct || !shippingAddress) {
      navigate("/cart");
      return;
    }

    setProducts(JSON.parse(checkoutProduct));
    setAddress(JSON.parse(shippingAddress));
  }, [navigate]);

  const calculateTotal = () => {
    return products.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  };

  const handlePayment = async () => {
    setProcessing(true);

    // Create order
    const orderData = {
      products: products.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      })),
      totalAmount: calculateTotal(),
      shippingAddress: address,
    };

    try {
      await api.post("/orders", orderData);

      // Clear checkout data
      localStorage.removeItem("checkoutProduct");
      localStorage.removeItem("shippingAddress");

      // Redirect to success page
      setTimeout(() => {
        navigate("/order-success");
      }, 2000);
    } catch (err) {
      alert("Payment failed. Please try again.");
      setProcessing(false);
    }
  };

  if (!address) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Payment</h2>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
        {products.map((item, index) => (
          <div key={index} className="flex justify-between mb-2">
            <span>
              {item.product.name} x {item.quantity}
            </span>
            <span>₹{item.product.price * item.quantity}</span>
          </div>
        ))}
        <div className="border-t mt-4 pt-4">
          <div className="flex justify-between text-xl font-bold">
            <span>Total Amount:</span>
            <span className="text-blue-600">₹{calculateTotal()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold mb-4">Shipping Address</h3>
        <p>{address.fullName}</p>
        <p>{address.phone}</p>
        <p>{address.addressLine}</p>
        <p>
          {address.city}, {address.state} - {address.pincode}
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
        <div className="border p-4 rounded mb-4 bg-gray-50">
          <p className="font-semibold">💳 Cash on Delivery (COD)</p>
          <p className="text-sm text-gray-600">Pay when you receive your order</p>
        </div>

        <button
          onClick={handlePayment}
          disabled={processing}
          className={`w-full ${
            processing ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          } text-white py-3 rounded-lg text-lg font-semibold`}
        >
          {processing ? "Processing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default Payment;