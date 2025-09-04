import { BsTruck } from "react-icons/bs";
import { MdOutlineShield } from "react-icons/md";
import { FaHeadphones } from "react-icons/fa6";

const DeliveryInfo = () => {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 py-10 lg:flex-row lg:gap-4 lg:py-20">
      <div className="flex flex-col items-center justify-center">
        <p className="rounded-xl bg-gray-300 p-3">
          <BsTruck className="size-6" />
        </p>
        <p className="text-md mt-4 mb-1">Free Shipping</p>
        <p className="text-md text-gray-500">Orders over $100</p>
      </div>
      <div className="flex flex-col items-center justify-center">
        <p className="rounded-xl bg-gray-300 p-3">
          <MdOutlineShield className="size-6" />
        </p>
        <p className="text-md mt-4 mb-1">2 Years Warranty</p>
        <p className="text-md text-gray-500">Comprehensive warranty coverage</p>
      </div>
      <div className="flex flex-col items-center justify-center">
        <p className="rounded-xl bg-gray-300 p-3">
          <FaHeadphones className="size-6" />
        </p>
        <p className="text-md mt-4 mb-1">Expert Support</p>
        <p className="text-md text-gray-500">24/7 customer support</p>
      </div>
    </div>
  );
};

export default DeliveryInfo;
