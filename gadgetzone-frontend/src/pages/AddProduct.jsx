import React, { useState } from "react";
import api from "../api/axios";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  
  // Dynamic specs based on category
  const [specs, setSpecs] = useState({});

  // Define spec fields for each category
  const categorySpecs = {
    mobile: [
      { key: "brand", label: "Brand", placeholder: "Samsung, Apple, etc." },
      { key: "ram", label: "RAM", placeholder: "8GB, 12GB" },
      { key: "storage", label: "Storage", placeholder: "128GB, 256GB" },
      { key: "battery", label: "Battery", placeholder: "4000mAh, 5000mAh" },
      { key: "processor", label: "Processor", placeholder: "Snapdragon 888" },
      { key: "display", label: "Display", placeholder: "6.5 inch AMOLED" },
      { key: "camera", label: "Camera", placeholder: "48MP + 12MP" },
    ],
    laptop: [
      { key: "brand", label: "Brand", placeholder: "Dell, HP, Lenovo" },
      { key: "ram", label: "RAM", placeholder: "8GB, 16GB, 32GB" },
      { key: "storage", label: "Storage", placeholder: "512GB SSD, 1TB HDD" },
      { key: "processor", label: "Processor", placeholder: "Intel i7, AMD Ryzen" },
      { key: "graphics", label: "Graphics", placeholder: "NVIDIA GTX 1650" },
      { key: "display", label: "Display", placeholder: "15.6 inch FHD" },
      { key: "os", label: "Operating System", placeholder: "Windows 11, macOS" },
    ],
    headphone: [
      { key: "brand", label: "Brand", placeholder: "Sony, JBL, Bose" },
      { key: "type", label: "Type", placeholder: "Over-ear, In-ear, On-ear" },
      { key: "wireless", label: "Wireless", placeholder: "Yes / No" },
      { key: "battery", label: "Battery Life", placeholder: "20 hours, 30 hours" },
      { key: "noiseCancellation", label: "Noise Cancellation", placeholder: "Active / Passive / None" },
      { key: "connectivity", label: "Connectivity", placeholder: "Bluetooth 5.0, 3.5mm jack" },
    ],
    camera: [
      { key: "brand", label: "Brand", placeholder: "Canon, Nikon, Sony" },
      { key: "type", label: "Type", placeholder: "DSLR, Mirrorless, Point & Shoot" },
      { key: "megapixels", label: "Megapixels", placeholder: "24MP, 48MP" },
      { key: "sensor", label: "Sensor", placeholder: "Full Frame, APS-C" },
      { key: "videoResolution", label: "Video Resolution", placeholder: "4K, 1080p" },
      { key: "iso", label: "ISO Range", placeholder: "100-25600" },
      { key: "lens", label: "Lens", placeholder: "18-55mm kit lens" },
    ],
    smartwatch: [
      { key: "brand", label: "Brand", placeholder: "Apple, Samsung, Fitbit" },
      { key: "display", label: "Display", placeholder: "1.4 inch AMOLED" },
      { key: "battery", label: "Battery Life", placeholder: "2 days, 5 days" },
      { key: "waterResistance", label: "Water Resistance", placeholder: "IP68, 5ATM" },
      { key: "sensors", label: "Sensors", placeholder: "Heart rate, SpO2, GPS" },
      { key: "compatibility", label: "Compatibility", placeholder: "iOS, Android" },
    ],
    keyboard: [
      { key: "brand", label: "Brand", placeholder: "Logitech, Razer" },
      { key: "type", label: "Type", placeholder: "Mechanical, Membrane" },
      { key: "wireless", label: "Wireless", placeholder: "Yes / No" },
      { key: "backlight", label: "Backlight", placeholder: "RGB, Single Color, None" },
      { key: "layout", label: "Layout", placeholder: "Full size, TKL, 60%" },
    ],
    mouse: [
      { key: "brand", label: "Brand", placeholder: "Logitech, Razer" },
      { key: "type", label: "Type", placeholder: "Wired, Wireless" },
      { key: "dpi", label: "DPI", placeholder: "1600, 3200, 6400" },
      { key: "buttons", label: "Buttons", placeholder: "6, 8, 12" },
      { key: "sensor", label: "Sensor", placeholder: "Optical, Laser" },
    ],
    tablet: [
      { key: "brand", label: "Brand", placeholder: "Apple, Samsung" },
      { key: "display", label: "Display", placeholder: "10.5 inch LCD" },
      { key: "storage", label: "Storage", placeholder: "64GB, 128GB" },
      { key: "ram", label: "RAM", placeholder: "4GB, 6GB" },
      { key: "battery", label: "Battery", placeholder: "8000mAh" },
      { key: "os", label: "Operating System", placeholder: "iPadOS, Android" },
    ],
    speaker: [
      { key: "brand", label: "Brand", placeholder: "JBL, Bose, Sony" },
      { key: "type", label: "Type", placeholder: "Bluetooth, Smart, Portable" },
      { key: "battery", label: "Battery Life", placeholder: "10 hours, 20 hours" },
      { key: "waterproof", label: "Waterproof", placeholder: "IPX7, IPX5" },
      { key: "connectivity", label: "Connectivity", placeholder: "Bluetooth 5.0, Aux" },
      { key: "power", label: "Power Output", placeholder: "20W, 40W" },
    ],
    monitor: [
      { key: "brand", label: "Brand", placeholder: "Dell, LG, Samsung" },
      { key: "size", label: "Size", placeholder: "24 inch, 27 inch" },
      { key: "resolution", label: "Resolution", placeholder: "1080p, 1440p, 4K" },
      { key: "refreshRate", label: "Refresh Rate", placeholder: "60Hz, 144Hz" },
      { key: "panelType", label: "Panel Type", placeholder: "IPS, VA, TN" },
      { key: "ports", label: "Ports", placeholder: "HDMI, DisplayPort, USB-C" },
    ],
  };

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);
    setSpecs({}); // Reset specs when category changes
  };

  const handleSpecChange = (key, value) => {
    setSpecs({ ...specs, [key]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/products",
        {
          name,
          category,
          price,
          stock,
          image,
          specs,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product submitted for admin approval!");

      // Reset form
      setName("");
      setCategory("");
      setPrice("");
      setStock("");
      setImage("");
      setSpecs({});
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error submitting product");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl"
      >
        <h2 className="text-2xl font-bold mb-6">Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />

        <select
          value={category}
          onChange={handleCategoryChange}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        >
          <option value="">Select Category</option>
          <option value="mobile">Mobile</option>
          <option value="laptop">Laptop</option>
          <option value="headphone">Headphone</option>
          <option value="camera">Camera</option>
          <option value="smartwatch">Smartwatch</option>
          <option value="keyboard">Keyboard</option>
          <option value="mouse">Mouse</option>
          <option value="tablet">Tablet</option>
          <option value="speaker">Speaker</option>
          <option value="monitor">Monitor</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md"
          required
        />

        {/* Dynamic Specs Fields */}
        {category && categorySpecs[category] && (
          <div className="mb-4 p-4 bg-gray-50 rounded-md border">
            <h3 className="font-semibold mb-3 text-lg">Product Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {categorySpecs[category].map((spec) => (
                <div key={spec.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {spec.label}
                  </label>
                  <input
                    type="text"
                    placeholder={spec.placeholder}
                    value={specs[spec.key] || ""}
                    onChange={(e) => handleSpecChange(spec.key, e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
        >
          Submit Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;