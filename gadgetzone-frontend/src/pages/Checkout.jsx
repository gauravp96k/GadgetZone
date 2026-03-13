import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Checkout = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadCheckoutData();
  }, [navigate]);

  const loadCheckoutData = async () => {
    // Get checkout products
    const checkoutProduct = localStorage.getItem("checkoutProduct");
    if (!checkoutProduct) {
      alert("No items to checkout");
      navigate("/cart");
      return;
    }

    try {
      const parsedProducts = JSON.parse(checkoutProduct);
      console.log("Checkout products:", parsedProducts);
      setProducts(parsedProducts);
    } catch (err) {
      console.error("Error parsing checkout data:", err);
      navigate("/cart");
      return;
    }

    // Fetch addresses
    await fetchAddresses();
    setLoading(false);
  };

  const fetchAddresses = async () => {
    try {
      const res = await api.get("/addresses");
      console.log("Fetched addresses:", res.data);
      setAddresses(res.data);

      // Auto-select default or first address
      if (res.data.length > 0) {
        const defaultAddr = res.data.find((addr) => addr.isDefault);
        const addressToSelect = defaultAddr || res.data[0];
        console.log("Auto-selecting address:", addressToSelect);
        setSelectedAddress(addressToSelect);
      }
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  };

  const handleAddNewAddress = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/addresses", newAddress);
      const newAddr = res.data;
      setAddresses([...addresses, newAddr]);
      setSelectedAddress(newAddr);
      setShowNewAddressForm(false);

      // Reset form
      setNewAddress({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: "",
        isDefault: false,
      });

      alert("Address added successfully!");
    } catch (err) {
      alert("Error adding address");
      console.error(err);
    }
  };

  const handleDeleteAddress = async (id, e) => {
    e.stopPropagation();

    if (!window.confirm("Delete this address?")) return;

    try {
      await api.delete(`/addresses/${id}`);
      const updatedAddresses = addresses.filter((addr) => addr._id !== id);
      setAddresses(updatedAddresses);

      if (selectedAddress?._id === id) {
        setSelectedAddress(updatedAddresses.length > 0 ? updatedAddresses[0] : null);
      }
    } catch (err) {
      alert("Error deleting address");
    }
  };

  const handleSelectAddress = (addr) => {
    console.log("Selecting address:", addr);
    setSelectedAddress(addr);
  };

  const calculateTotal = () => {
    if (!products || products.length === 0) return 0;
    
    return products.reduce((sum, item) => {
      const price = item.product?.price || item.price || 0;
      const quantity = item.quantity || 1;
      return sum + price * quantity;
    }, 0);
  };

  const handleProceedToPayment = () => {
    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    console.log("Proceeding to payment with address:", selectedAddress);
    localStorage.setItem("shippingAddress", JSON.stringify(selectedAddress));
    navigate("/payment");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Checkout</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - Address Selection */}
          <div className="md:col-span-2 space-y-6">
            {/* Address Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Select Delivery Address</h3>
                <button
                  type="button"
                  onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  {showNewAddressForm ? "✕ Cancel" : "+ Add Address"}
                </button>
              </div>

              {/* New Address Form */}
              {showNewAddressForm && (
                <form
                  onSubmit={handleAddNewAddress}
                  className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200"
                >
                  <h4 className="font-semibold mb-4 text-lg">Add New Address</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={newAddress.fullName}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, fullName: e.target.value })
                      }
                      className="col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={newAddress.phone}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, phone: e.target.value })
                      }
                      className="col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                    <textarea
                      placeholder="Address Line (House No, Building, Street) *"
                      value={newAddress.addressLine}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          addressLine: e.target.value,
                        })
                      }
                      className="col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      rows="2"
                      required
                    />
                    <input
                      type="text"
                      placeholder="City *"
                      value={newAddress.city}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, city: e.target.value })
                      }
                      className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      value={newAddress.state}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, state: e.target.value })
                      }
                      className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Pincode *"
                      value={newAddress.pincode}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, pincode: e.target.value })
                      }
                      className="col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                    <label className="col-span-2 flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newAddress.isDefault}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            isDefault: e.target.checked,
                          })
                        }
                        className="w-4 h-4"
                      />
                      <span className="text-sm font-medium">Set as default address</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition shadow-md"
                  >
                    💾 Save Address
                  </button>
                </form>
              )}

              {/* Saved Addresses List */}
              <div className="space-y-3">
                {addresses.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <div className="text-5xl mb-4">📍</div>
                    <p className="text-gray-600 mb-4 font-medium">
                      No saved addresses yet
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowNewAddressForm(true)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      + Add Your First Address
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-3">
                      Click on an address to select it for delivery
                    </p>
                    {addresses.map((addr) => (
                      <div
                        key={addr._id}
                        onClick={() => handleSelectAddress(addr)}
                        className={`relative p-5 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedAddress?._id === addr._id
                            ? "border-blue-600 bg-blue-50 shadow-lg ring-2 ring-blue-200"
                            : "border-gray-300 hover:border-blue-400 hover:bg-gray-50 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          {/* Radio Button */}
                          <div
                            className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                              selectedAddress?._id === addr._id
                                ? "border-blue-600 bg-blue-600 shadow-md"
                                : "border-gray-400"
                            }`}
                          >
                            {selectedAddress?._id === addr._id && (
                              <div className="w-3 h-3 bg-white rounded-full"></div>
                            )}
                          </div>

                          {/* Address Details */}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <p className="font-bold text-lg text-gray-800">
                                {addr.fullName}
                              </p>
                              {addr.isDefault && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                                  ✓ Default
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-700 font-medium mb-1">
                              📱 {addr.phone}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              {addr.addressLine}
                            </p>
                            <p className="text-sm text-gray-600">
                              📍 {addr.city}, {addr.state} - {addr.pincode}
                            </p>
                          </div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={(e) => handleDeleteAddress(addr._id, e)}
                            className="absolute top-3 right-3 text-red-600 hover:text-white hover:bg-red-600 px-3 py-1 rounded-lg transition-all font-medium text-sm"
                          >
                            🗑️ Delete
                          </button>
                        </div>

                        {/* Selected Indicator */}
                        {selectedAddress?._id === addr._id && (
                          <div className="mt-3 pt-3 border-t border-blue-200">
                            <p className="text-sm text-blue-700 font-semibold">
                              ✓ This address will be used for delivery
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary (Sticky) */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
              <h3 className="text-xl font-bold mb-6 pb-3 border-b">Order Summary</h3>

              {/* Products List */}
              <div className="space-y-4 mb-6">
                {products.map((item, index) => {
                  const productName = item.product?.name || item.name || "Product";
                  const productPrice = item.product?.price || item.price || 0;
                  const quantity = item.quantity || 1;

                  return (
                    <div key={index} className="flex justify-between pb-4 border-b">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{productName}</p>
                        <p className="text-sm text-gray-600">Qty: {quantity}</p>
                      </div>
                      <p className="font-bold text-gray-800">
                        ₹{(productPrice * quantity).toLocaleString()}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{calculateTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">FREE 🎉</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span className="font-semibold">Included</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-2xl font-bold mb-6 pt-4 border-t-2">
                <span>Total:</span>
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ₹{calculateTotal().toLocaleString()}
                </span>
              </div>

              {/* Selected Address Preview */}
              {selectedAddress && (
                <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <p className="text-xs font-bold text-blue-800 mb-2">
                    📦 Delivering to:
                  </p>
                  <p className="text-sm font-bold text-gray-800">
                    {selectedAddress.fullName}
                  </p>
                  <p className="text-xs text-gray-600">
                    {selectedAddress.city}, {selectedAddress.state}
                  </p>
                </div>
              )}

              {/* Proceed Button - ALWAYS VISIBLE */}
              <button
                type="button"
                onClick={handleProceedToPayment}
                disabled={!selectedAddress}
                className={`w-full py-4 rounded-lg text-white font-bold text-lg transition-all transform ${
                  selectedAddress
                    ? "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg hover:shadow-xl hover:scale-105"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {selectedAddress ? (
                  <>💳 Proceed to Payment →</>
                ) : (
                  <>⚠️ Select Address First</>
                )}
              </button>

              {!selectedAddress && addresses.length > 0 && (
                <p className="text-xs text-red-600 text-center mt-3 font-medium">
                  👆 Click on an address above to continue
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;