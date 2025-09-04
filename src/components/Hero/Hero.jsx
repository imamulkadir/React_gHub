import React from "react";
import heroBg from "../../assets/herobg.png";

const Hero = () => {
  return (
    <div className="bg-gray-100 lg:h-[calc(90vh-100px)]">
      <div className="mx-auto flex flex-col-reverse items-center justify-center gap-4 border-gray-900 p-4 lg:max-w-7xl lg:flex-row lg:p-0">
        <div className="max-w-md space-y-8 lg:w-1/2">
          <h1 className="text-center text-3xl font-bold lg:max-w-sm lg:text-left lg:text-5xl">
            Premium Audio Experience
          </h1>
          <p className="text-center text-gray-500 lg:text-left">
            Discover our curated collection of premium headphones, earbuds, and
            audio accessories designed for audiophiles.
          </p>
          <div className="flex justify-center gap-4 pb-10 lg:justify-start lg:pb-0">
            <button className="cursor-pointer rounded-2xl border border-transparent bg-[#15243a] px-4 py-2 font-bold text-white shadow-none transition-all duration-300 hover:border hover:border-[#15243a] hover:bg-transparent hover:text-[#15243a]">
              Shop Now
            </button>

            <button className="cursor-pointer rounded-2xl border border-[#15243a] bg-transparent px-4 py-2 font-bold text-[#15243a] shadow-none transition-all duration-300 hover:bg-[#15243a] hover:text-white">
              Learn More
            </button>
          </div>
        </div>
        <div className="lg:w-1/2">
          <img
            src={heroBg}
            alt="herobg"
            className="h-62 w-full object-cover lg:h-full lg:w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
