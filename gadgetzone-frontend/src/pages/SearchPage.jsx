import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const SearchPage = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products`)
      .then((res) => {
        const filtered = res.data.filter((p) =>
          p.name.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
      })
      .catch((err) => console.log(err));
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h2 className="text-3xl font-bold mb-6">
        Search Results for "{query}"
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {results.length > 0 ? (
          results.map((product) => (
            <div
              key={product._id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
              <p className="text-gray-600 mt-1">Price: ₹{product.price}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-700">No products found</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
