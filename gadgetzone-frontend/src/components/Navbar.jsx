import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaShoppingCart, FaBox } from "react-icons/fa";
import { GiCircuitry } from "react-icons/gi";
import api from "../api/axios";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    loadUserData();
  }, [location]); // Re-run when route changes

  const loadUserData = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      // Fetch cart only for customers
      const userRole = parsedUser.user?.role || parsedUser.role;
      if (userRole === "customer") {
        fetchCartCount();
      }
    } else {
      setUser(null);
      setCartCount(0);
    }
  };

  const fetchCartCount = async () => {
    try {
      const res = await api.get("/cart");
      const count = res.data?.products?.length || 0;
      setCartCount(count);
    } catch (err) {
      console.error("Error fetching cart:", err);
      setCartCount(0);
    }
  };

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setCartCount(0);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?keyword=${search}`);
    setSearch("");
  };

  // Get user details
  const userName = user?.user?.name || user?.name;
  const userRole = user?.user?.role || user?.role;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <Link to="/home" className="flex items-center space-x-2">
            <GiCircuitry className="text-blue-600 text-4xl" />
            <span className="font-bold text-xl text-gray-800">GadgetZone</span>
          </Link>

          <form
            onSubmit={handleSearch}
            className="flex-1 mx-4 hidden sm:flex max-w-md"
          >
            <input
              type="text"
              placeholder="Search gadgets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600 transition"
            >
              Search
            </button>
          </form>

          <div className="flex items-center space-x-4">
            <div className="flex gap-4 items-center">
              {user ? (
                <>
                  <span>
                    👋 Hello, <b>{userName}</b>
                    {userRole === "seller" && (
                      <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        Seller
                      </span>
                    )}
                    {userRole === "admin" && (
                      <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                        Admin
                      </span>
                    )}
                  </span>

                  {userRole === "customer" && (
                    <Link
                      to="/my-orders"
                      className="flex items-center gap-1 text-gray-700 hover:text-blue-500"
                    >
                      <FaBox />
                      <span>My Orders</span>
                    </Link>
                  )}

                  {userRole === "seller" && (
                    <Link
                      to="/seller/dashboard"
                      className="flex items-center gap-1 text-gray-700 hover:text-blue-500"
                    >
                      <FaBox />
                      <span>Dashboard</span>
                    </Link>
                  )}

                  {userRole === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      className="flex items-center gap-1 text-gray-700 hover:text-blue-500"
                    >
                      <FaBox />
                      <span>Dashboard</span>
                    </Link>
                  )}

                  <button
                    onClick={logoutHandler}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-blue-500">
                    Login
                  </Link>
                  <Link to="/register" className="text-gray-700 hover:text-blue-500">
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* Show cart only for customers */}
            {userRole === "customer" && (
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-blue-500 transition"
              >
                <FaShoppingCart className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;