import React from "react";

const FooterLanding = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-4">GadgetZone 🔌</h3>
          <p className="text-gray-400 text-sm">
            GadgetZone is your one-stop shop for all gadgets. Buy authentic
            products from verified sellers and enjoy fast delivery!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-blue-400">Home</a></li>
            <li><a href="#" className="hover:text-blue-400">Shop</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact</a></li>
            <li>  <a href="/admin/login" className="underline text-blue-400 hover:text-blue-600">Admin Login</a></li>
            
          </ul>
        </div>
    
      
    
          

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
            <li><a href="#" className="hover:text-blue-400">Shipping</a></li>
            <li><a href="#" className="hover:text-blue-400">Returns</a></li>
            <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-gray-400 text-2xl">
            <a href="#" className="hover:text-blue-500">🌐</a>
            <a href="#" className="hover:text-blue-400">🐦</a>
            <a href="#" className="hover:text-pink-500">📸</a>
            <a href="#" className="hover:text-blue-600">🔗</a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; 2026 GadgetZone. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterLanding;
