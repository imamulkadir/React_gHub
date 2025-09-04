import React from "react";
import { FaStar } from "react-icons/fa";
import addToLocalStorage from "../Utilities/addToDb";

const Product = ({ product }) => {
  return (
    <div className="card h-96 shadow-sm lg:w-76">
      <figure className="group lg:h-76 lg:w-76">
        <img
          src={product.image}
          className="w-full object-contain transition-transform duration-300 group-hover:scale-105 lg:h-full lg:w-full"
          alt={product.title}
        />
      </figure>
      <div className="card-body">
        <p className="flex items-center gap-1 text-sm text-gray-500">
          <FaStar className="text-yellow-500" />
          <span className="flex items-center gap-0.5">
            <span>{product.ratings}</span>
            <span>({product.total_ratings})</span>
          </span>
        </p>
        <h2 className="text-xs lg:text-lg lg:font-semibold">{product.title}</h2>
        <p className="text-md font-semibold lg:text-lg">
          ${product.price.toFixed(2)}
        </p>
        <div className="card-actions justify-start">
          <button
            onClick={() => addToLocalStorage(product.id)}
            className="w-full cursor-pointer rounded-2xl border border-transparent bg-[#15243a] px-4 py-2 text-white transition-all duration-300 hover:border hover:border-[#15243a] hover:bg-transparent hover:text-[#15243a]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
