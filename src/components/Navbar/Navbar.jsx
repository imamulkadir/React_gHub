import React from "react";
import { Link, NavLink } from "react-router-dom";
import { BsCart2 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa6";

const Navbar = () => {
  const activeClassName =
    "text-black font-bold rounded-2xl transition-all duration-300";

  const links = (
    <>
      <li className="mx-2">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeClassName : "")}
        >
          Home
        </NavLink>
      </li>

      <li className="mx-2">
        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? activeClassName : "")}
        >
          Products
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="w-full">
      <div className="navbar mx-auto max-w-7xl text-black">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 bg-gray-100 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <h3 className="hidden text-xl font-bold lg:block">gHub</h3>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end flex items-center gap-6 pr-4 lg:pr-0">
          <Link to="/cart">
            <BsCart2
              className="cursor-pointer text-black transition-all duration-300 hover:scale-110 hover:text-[#6184ac]"
              size={20}
            />
          </Link>

          <Link to="/wishlist">
            {" "}
            <FaRegHeart
              className="cursor-pointer text-black transition-all duration-300 hover:scale-110 hover:text-[#6184ac]"
              size={20}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
