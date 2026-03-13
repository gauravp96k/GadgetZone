import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const SellerDashboard = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await api.get("/products/my-products");
      console.log("USER:", JSON.parse(localStorage.getItem("user")));
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      alert("Error deleting product");
      console.error(err);
    }
  };

  const approvedProducts = products.filter(p => p.isApproved);
  const pendingProducts = products.filter(p => !p.isApproved);

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Seller Dashboard</h2>

        <button
          onClick={() => navigate("/seller/add-product")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* APPROVED PRODUCTS */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-green-600">
          Approved Products ({approvedProducts.length})
        </h3>
        {approvedProducts.length === 0 ? (
          <p className="text-gray-500">No approved products yet</p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Product</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {approvedProducts.map((p) => (
                <tr key={p._id} className="border">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">₹{p.price}</td>
                  <td className="p-2">
                    <span className="text-green-600 font-semibold">Approved</span>
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* PENDING PRODUCTS */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-orange-600">
          Pending Products ({pendingProducts.length})
        </h3>
        {pendingProducts.length === 0 ? (
          <p className="text-gray-500">No pending products</p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Product</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingProducts.map((p) => (
                <tr key={p._id} className="border">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">₹{p.price}</td>
                  <td className="p-2">
                    <span className="text-orange-600 font-semibold">Pending</span>
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;