import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BsBagXFill } from "react-icons/bs";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState(1);
  return (
    <>
      {wishlist > 0 ? (
        <div className="w-full bg-gray-100 py-10">
          <div className="mx-auto min-h-[58vh] w-full max-w-7xl">
            <h2 className="mx-auto max-w-7xl px-4 text-2xl font-bold">
              Wishlist
            </h2>
          </div>
        </div>
      ) : (
        <div className="w-full bg-gray-100 py-10">
          <h2 className="mx-auto max-w-7xl px-4 text-2xl font-bold">
            Empty Wishlist
          </h2>
          <div className="mx-auto flex min-h-[58vh] w-full max-w-7xl flex-col items-center justify-center gap-4">
            <BsBagXFill className="mx-auto text-4xl text-red-800" />
            <h1 className="text-center text-2xl font-bold">
              Your Wishlist is Empty
            </h1>
            <p className="text-center text-gray-500">
              Your wishlist is empty. Add items to your wishlist to get started.
            </p>
            <Link to="/products">
              <button className="cursor-pointer rounded-2xl border border-transparent bg-[#15243a] px-4 py-2 font-bold text-white shadow-none transition-all duration-300 hover:border hover:border-[#15243a] hover:bg-transparent hover:text-[#15243a]">
                Browse Products
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default WishlistPage;
