import React, { useEffect, useState } from "react";
import api from "../api/axios";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("pending");
  const [pendingProducts, setPendingProducts] = useState([]);
  const [approvedProducts, setApprovedProducts] = useState([]);
  const [sellers, setSellers] = useState([]);

  const fetchPending = async () => {
    try {
      const res = await api.get("/admin/pending");
      setPendingProducts(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const fetchApproved = async () => {
    try {
      const res = await api.get("/admin/approved");
      setApprovedProducts(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const fetchSellers = async () => {
    try {
      const res = await api.get("/admin/sellers");
      setSellers(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleApprove = async (id) => {
    try {
      await api.put(`/admin/approve/${id}`);
      fetchPending();
      fetchApproved();
    } catch (err) {
      alert("Error approving product");
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Are you sure you want to reject this product?")) return;
    try {
      await api.delete(`/admin/reject/${id}`);
      fetchPending();
    } catch (err) {
      alert("Error rejecting product");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/admin/delete/${id}`);
      fetchApproved();
    } catch (err) {
      alert("Error deleting product");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPending();
    fetchApproved();
    fetchSellers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      {/* TABS */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab("pending")}
          className={`px-4 py-2 ${
            activeTab === "pending"
              ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
              : "text-gray-600"
          }`}
        >
          Pending Products ({pendingProducts.length})
        </button>
        <button
          onClick={() => setActiveTab("approved")}
          className={`px-4 py-2 ${
            activeTab === "approved"
              ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
              : "text-gray-600"
          }`}
        >
          Approved Products ({approvedProducts.length})
        </button>
        <button
          onClick={() => setActiveTab("sellers")}
          className={`px-4 py-2 ${
            activeTab === "sellers"
              ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
              : "text-gray-600"
          }`}
        >
          All Sellers ({sellers.length})
        </button>
      </div>

      {/* PENDING TAB */}
      {activeTab === "pending" && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Pending Products</h3>
          {pendingProducts.length === 0 ? (
            <p className="text-gray-500">No pending products</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">Product</th>
                  <th className="p-2">Seller Name</th>
                  <th className="p-2">Seller Email</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingProducts.map((p) => (
                  <tr key={p._id} className="border">
                    <td className="p-2">{p.name}</td>
                    <td className="p-2">{p.sellerName}</td>
                    <td className="p-2">{p.sellerEmail}</td>
                    <td className="p-2">{p.category}</td>
                    <td className="p-2">₹{p.price}</td>
                    <td className="p-2 space-x-2">
                      <button
                        onClick={() => handleApprove(p._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(p._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* APPROVED TAB */}
      {activeTab === "approved" && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Approved Products</h3>
          {approvedProducts.length === 0 ? (
            <p className="text-gray-500">No approved products</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">Product</th>
                  <th className="p-2">Seller Name</th>
                  <th className="p-2">Seller Email</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Approved Date</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {approvedProducts.map((p) => (
                  <tr key={p._id} className="border">
                    <td className="p-2">{p.name}</td>
                    <td className="p-2">{p.sellerName}</td>
                    <td className="p-2">{p.sellerEmail}</td>
                    <td className="p-2">{p.category}</td>
                    <td className="p-2">₹{p.price}</td>
                    <td className="p-2">
                      {new Date(p.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="p-2">
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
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
      )}

      {/* SELLERS TAB */}
      {activeTab === "sellers" && (
        <div>
          <h3 className="text-xl font-semibold mb-4">All Sellers</h3>
          {sellers.length === 0 ? (
            <p className="text-gray-500">No sellers registered</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Joined Date</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((seller) => (
                  <tr key={seller._id} className="border">
                    <td className="p-2">{seller.name}</td>
                    <td className="p-2">{seller.email}</td>
                    <td className="p-2">
                      {new Date(seller.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;