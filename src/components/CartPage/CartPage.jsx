import React, { useEffect, useState } from "react";
import { BsBagXFill } from "react-icons/bs";
import { Link, useLoaderData } from "react-router-dom";
import { getFromLocalStorage } from "../Utilities/addToDb";
import CartList from "../CartList/CartList";

const CartPage = () => {
  const products = useLoaderData(); // all products
  const [cartItems, setCartItems] = useState([]); // objects: { product info + quantity }
  const [shippingFeeAmount, setShippingFeeAmount] = useState(0);

  useEffect(() => {
    const storedCartIds = getFromLocalStorage(); // e.g., [1,2]
    const cartProducts = products
      .filter((p) => storedCartIds.includes(p.id))
      .map((p) => ({ ...p, quantity: 1 })); // default quantity = 1
    setCartItems(cartProducts);
  }, [products]);

  // update quantity for a product
  const updateQuantity = (id, newQuantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item,
      ),
    );
  };

  // remove a product
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // subtotal
  const subtotal = cartItems
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  // total = subtotal + shipping
  const total = (parseFloat(subtotal) + shippingFeeAmount).toFixed(2);

  return (
    <>
      {cartItems.length > 0 ? (
        <div className="w-full bg-gray-100 py-10">
          <div className="mx-auto min-h-[58vh] w-full max-w-7xl">
            <h2 className="mx-auto max-w-7xl p-4 text-2xl font-bold">
              Shopping Cart ({cartItems.length} Items)
            </h2>
            <div className="flex items-start justify-between gap-6 px-4">
              <div className="grid w-4/6 grid-cols-1 gap-4">
                <CartList
                  cartItems={cartItems}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                />
              </div>
              <div className="w-2/6 rounded-2xl border border-gray-200 p-10">
                <h2 className="mb-4 text-xl font-bold">Order Summary</h2>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <h3 className="text-md text-gray-500">Subtotal</h3>
                    <p className="text-md">${subtotal}</p>
                  </div>
                  <div className="flex justify-between">
                    <h3 className="text-md text-gray-500">Shipping</h3>
                    <p className="text-md">${shippingFeeAmount.toFixed(2)}</p>
                  </div>
                  <div className="my-4 flex-grow border-t border-gray-300"></div>
                  <div className="flex justify-between">
                    <h3 className="text-xl font-bold">Total</h3>
                    <p className="text-xl font-bold">${total}</p>
                  </div>
                  <div className="mt-6 flex flex-col justify-between gap-2">
                    <button className="cursor-pointer rounded-2xl border border-transparent bg-[#15243a] px-4 py-2 font-bold text-white shadow-none transition-all duration-300 hover:border hover:border-[#15243a] hover:bg-transparent hover:text-[#15243a]">
                      Purchase Now
                    </button>

                    <button className="cursor-pointer rounded-2xl border border-[#15243a] bg-transparent px-4 py-2 font-bold text-[#15243a] shadow-none transition-all duration-300 hover:bg-[#15243a] hover:text-white">
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full bg-gray-100 py-10">
          <h2 className="mx-auto max-w-7xl px-4 text-2xl font-bold">
            Empty Cart
          </h2>
          <div className="mx-auto flex min-h-[58vh] w-full max-w-7xl flex-col items-center justify-center gap-4">
            <BsBagXFill className="mx-auto text-4xl text-red-800" />
            <h1 className="text-center text-2xl font-bold">
              Your Cart is Empty
            </h1>
            <p className="text-center text-gray-500">
              Your cart is empty. Add items to your cart to get started.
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

export default CartPage;
