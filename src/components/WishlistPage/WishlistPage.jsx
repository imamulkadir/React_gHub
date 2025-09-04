import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { BsArrowLeft, BsBagXFill, BsTrashFill } from "react-icons/bs";
import { getFromWishlist } from "../Utilities/addToDb";
import Product from "../Product/Product";

const WishlistPage = () => {
  const [wishlistCheck, setWishlistCheck] = useState(1);
  const wishlist = useLoaderData();
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const storedWishlistIds = getFromWishlist();
    const wishlistProducts = wishlist.filter((p) =>
      storedWishlistIds.includes(p.id),
    );
    setWishlistItems(wishlistProducts);
  }, [wishlist]);
  console.log(wishlistItems);

  const handleSetWishlistCheck = () => {
    setWishlistCheck(0);
    localStorage.removeItem("wishlist");
  };

  return (
    <>
      {wishlistCheck > 0 ? (
        <div className="w-full bg-gray-100 py-10">
          <div className="mx-auto min-h-[58vh] w-full max-w-7xl">
            <div className="my-4 flex justify-between px-4">
              <Link to="/products">
                <h2 className="flex cursor-pointer items-center gap-2 border border-transparent text-sm font-semibold text-black transition-all duration-300 hover:text-cyan-800">
                  <BsArrowLeft /> Back to Products
                </h2>
              </Link>
              <h2
                onClick={() => handleSetWishlistCheck()}
                className="flex cursor-pointer items-center gap-2 border border-transparent text-sm font-semibold text-black transition-all duration-300 hover:text-red-500"
              >
                Reset Wishlist <BsTrashFill />
              </h2>
            </div>
            <h2 className="mx-auto max-w-7xl px-4 text-2xl font-bold">
              <div className="grid grid-cols-2 place-items-center gap-4 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-0">
                {wishlistItems.map((wishlistItem) => (
                  <Product key={wishlistItem.id} product={wishlistItem} />
                ))}
              </div>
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
