import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CategoryPage = () => {
  const { name } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products?category=${name}`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, [name]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h2 className="text-3xl font-bold mb-6 text-center capitalize">{name}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product._id}
            to={`/product/${product._id}`}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <div className="w-full h-48 sm:h-56 md:h-52 lg:h-56 xl:h-60 flex items-center justify-center bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
            <p className="text-gray-600 mt-1">Price: ₹{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;