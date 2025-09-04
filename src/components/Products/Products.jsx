import { IoIosArrowDown } from "react-icons/io";
import { useLoaderData } from "react-router-dom";
import Product from "../Product/Product";

const Products = () => {
  const allProducts = useLoaderData();
  //   console.log(allProducts);
  return (
    <div className="min-h-screen w-full bg-gray-100 pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col space-y-2 py-10 lg:items-start">
          <h1 className="text-center text-2xl font-bold">All Products</h1>
          <p className="px-4 text-center text-gray-500 lg:px-0">
            Discover our complete collection of premium audio products. Happy
            Shopping!
          </p>
          <div className="mt-4 flex w-full items-center justify-between rounded-lg bg-gray-200 p-4">
            <div className="flex items-center justify-between gap-6">
              <p className="hidden font-semibold lg:block">Filter & Sort: </p>
              <div className="dropdown dropdown-hover">
                <div
                  tabIndex={0}
                  role="button"
                  className="flex items-center gap-2 font-light"
                >
                  All Categories <IoIosArrowDown />
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu rounded-box z-1 w-52 bg-white p-2 font-light shadow-sm"
                >
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Headphones</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Earbuds</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Wearables</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Speakers</a>
                  </li>
                </ul>
              </div>
              <div className="dropdown dropdown-hover">
                <div
                  tabIndex={0}
                  role="button"
                  className="flex items-center gap-2 font-light"
                >
                  Featured <IoIosArrowDown />
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu rounded-box z-1 w-52 bg-white p-2 font-light shadow-sm"
                >
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Price: Low to High</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Price: High to Low</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Highest Rated</a>
                  </li>
                  <li className="transition-all duration-200 hover:rounded-md hover:bg-gray-100 hover:text-black">
                    <a>Name: A to Z</a>
                  </li>
                </ul>
              </div>
            </div>
            <p className="font-light text-gray-500">
              {allProducts.length} items
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 place-items-center gap-4 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-0">
          {allProducts.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
