import React from "react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold mb-4">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-6">
          Thank you for your order. You will receive a confirmation email shortly.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/my-orders")}
            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            View My Orders
          </button>
          <button
            onClick={() => navigate("/home")}
            className="flex-1 bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;