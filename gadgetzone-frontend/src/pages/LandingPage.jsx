import React from "react";
import { Link } from "react-router-dom";
import { GiCircuitry } from "react-icons/gi"; // example icon
import FooterLanding from "../components/FooterLanding";

const features = [
  { title: "Verified Sellers", description: "All sellers are verified and trusted.", emoji: "✅" },
  { title: "Authorized Products", description: "100% genuine gadgets from authorized vendors.", emoji: "🔒" },
  { title: "Fast Delivery", description: "Get your gadgets delivered within 3-5 days.", emoji: "🚚" },
];

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="flex justify-center items-center py-6 bg-white shadow-md space-x-3">
        <GiCircuitry className="text-blue-600 text-4xl" />
        <h1 className="text-3xl font-extrabold text-blue-600">GadgetZone</h1>
      </header>
       <br /><br /> <br /><br />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-5xl font-bold mb-4 text-gray-800">Welcome to GadgetZone</h2>
        <p className="text-xl mb-6 text-gray-600">Your one-stop shop for all gadgets</p>
      <Link
  to="/home"
  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
>
  Continue Shopping
</Link>

        {/* Feature Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center"
            >
              <div className="text-4xl mb-3">{feature.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
      <br /><br /> <br /><br /> <br /><br /> <br /><br />

      {/* Footer Component */}
      <FooterLanding />
    </div>
  );
};

export default LandingPage;
