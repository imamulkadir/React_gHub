import { BsTruck } from "react-icons/bs";
import {
  FaArrowLeft,
  FaHeadphones,
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { MdOutlineShield } from "react-icons/md";
import { Link, useLoaderData, useParams } from "react-router-dom";

const ProductDetails = () => {
  const products = useLoaderData();
  const { productId } = useParams();
  const product = products.find(
    (product) => product.id === parseInt(productId),
  );
  console.log(product);
  return (
    <div className="lg:mx-auto lg:min-h-screen lg:max-w-7xl lg:p-4">
      <Link to="/products">
        <h2 className="flex max-w-xl cursor-pointer items-center gap-2 text-sm font-semibold text-black transition-all duration-300 hover:text-cyan-800">
          <FaArrowLeft /> Back to Products
        </h2>
      </Link>
      <div className="my-4 flex items-start justify-center gap-4">
        <div className="w-1/2">
          <img
            src={product.image}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="w-1/2 p-4">
          <p className="text-balck my-2 w-fit rounded-lg bg-gray-300 px-2 py-1 text-xs capitalize lg:text-sm">
            {product.category}
          </p>
          <h2 className="my-4 text-3xl font-bold">{product.title}</h2>
          <p className="my-4 flex items-center gap-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar />
            </span>
            <span>
              {product.ratings} <span>({product.total_ratings})</span>
            </span>
          </p>
          <p className="text-2xl font-bold text-gray-900">${product.price}</p>
          <div className="my-4 flex-grow border-t border-gray-300"></div>
          <h2 className="my-4 text-xl font-bold text-gray-800">Description</h2>
          <p className="text-gray-500">{product.description}</p>
          <p className="text-md my-4 font-semibold text-gray-800">
            Key Features
          </p>
          <ul className="list-inside list-disc text-gray-500">
            {product.specifications.map((specification) => (
              <li className="my-2" key={specification}>
                {specification}
              </li>
            ))}
          </ul>
          <div className="my-4 flex-grow border-t border-gray-300"></div>

          <div className="flex gap-2">
            <button className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-transparent bg-gray-200 px-4 py-2 font-bold text-[#15243a] shadow-none transition-all duration-300 hover:bg-[#15243a] hover:text-white">
              <FaShoppingCart size={20} />
              Add to Cart
            </button>

            <button className="flex w-12 cursor-pointer items-center justify-center rounded-xl border border-[#15243a] bg-transparent px-0 font-bold text-[#15243a] shadow-none transition-all duration-300 hover:bg-[#15243a] hover:text-white">
              <FaHeart size={20} />
            </button>
          </div>
          <div className="my-8 flex items-center justify-center gap-4 rounded-xl border border-gray-300 p-6">
            <div className="flex flex-col items-center justify-center">
              <p className="rounded-xl">
                <BsTruck className="size-6" />
              </p>
              <p className="text-md mt-4 mb-1">Free Shipping</p>
              <p className="text-md text-center text-gray-500">
                Orders over $100
              </p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="rounded-xl">
                <MdOutlineShield className="size-6" />
              </p>
              <p className="text-md mt-4 mb-1">2 Years Warranty</p>
              <p className="text-md text-center text-gray-500">
                Comprehensive warranty coverage
              </p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="rounded-xl">
                <FaHeadphones className="size-6" />
              </p>
              <p className="text-md mt-4 mb-1">Expert Support</p>
              <p className="text-md text-center text-gray-500">
                24/7 customer support
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
