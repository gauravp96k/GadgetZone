import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../api/axios";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data } = await api.get(`/products?keyword=${keyword}`);
        setProducts(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    if (keyword) {
      fetchResults();
    }
  }, [keyword]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-xl font-bold mb-6">
        Search Results for "<span className="text-blue-600">{keyword}</span>"
      </h2>

      {products.length === 0 ? (
        <div className="text-center mt-10">
          <p className="text-gray-600 text-lg">No products found for "{keyword}"</p>
          <Link
            to="/home"
            className="mt-4 inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Link
              key={p._id}
              to={`/product/${p._id}`}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white"
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-contain mb-3"
              />
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-gray-600 mt-1">Category: {p.category}</p>
              <p className="text-blue-600 font-bold text-xl mt-2">₹{p.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;