import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const SellerAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    let response;

    if (isLogin) {
      response = await api.post("/auth/login", { email, password });
    } else {
      response = await api.post("/auth/register", {
        name,
        email,
        password,
        role: "seller",
      });
    }

    // 🔥 VERY IMPORTANT
    localStorage.setItem("user", JSON.stringify(response.data));
window.location.href = "/seller/dashboard";
    navigate("/seller/dashboard");
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6">{isLogin ? "Seller Login" : "Seller Register"}</h2>

        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded-md"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {isLogin ? "Login" : "Register"}
        </button>

        <p className="mt-4 text-center text-sm">
          {isLogin ? "New Seller?" : "Already registered?"}{" "}
          <button
            type="button"
            className="text-blue-600 underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default SellerAuth;
