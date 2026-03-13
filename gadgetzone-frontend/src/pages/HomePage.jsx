import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "./Productcard";
import Footer from "../components/Footer"
const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const productRes = await api.get("/products");
      const categoryRes = await api.get("/products/categories");
      setProducts(productRes.data);
      setCategories(categoryRes.data);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 " >
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to GadgetZone</h1>
          <p className="text-xl">Discover the latest gadgets at amazing prices</p>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/category/${cat._id}`}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition text-center"
            >
              <div className="w-full h-32 flex items-center justify-center bg-gray-100 rounded mb-2">
                <img
                  src={cat.image}
                  alt={cat._id}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <p className="font-semibold capitalize">{cat._id}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default HomePage;