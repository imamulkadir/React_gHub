import { FaStar } from "react-icons/fa";

const FeaturedProduct = ({ featured_product }) => {
  return (
    <div className="card h-96 shadow-sm lg:w-76">
      <figure className="group lg:h-76 lg:w-76">
        <img
          src={featured_product.image}
          className="w-full object-contain transition-transform duration-300 group-hover:scale-105 lg:h-full lg:w-full"
          alt={featured_product.title}
        />
      </figure>
      <div className="card-body">
        <p className="flex items-center gap-1 text-sm text-gray-500">
          <FaStar className="text-yellow-500" />
          <span className="flex items-center gap-0.5">
            <span>{featured_product.ratings}</span>
            <span>({featured_product.total_ratings})</span>
          </span>
        </p>
        <h2 className="text-xs lg:text-lg lg:font-semibold">
          {featured_product.title}
        </h2>
        <p className="text-md font-semibold lg:text-lg">
          ${featured_product.price.toFixed(2)}
        </p>
        <div className="card-actions justify-start">
          <button className="w-full cursor-pointer rounded-2xl border border-transparent bg-[#15243a] px-4 py-2 text-white transition-all duration-300 hover:border hover:border-[#15243a] hover:bg-transparent hover:text-[#15243a]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
    // <div clas>
    //   <div>
    //     <img src={featured_product.image} alt={featured_product.title} />
    //   </div>
    //   <div>
    //     <p>
    //       {featured_product.ratings}{" "}
    //       <span>({featured_product.total_ratings})</span>
    //     </p>
    //     <h3>{featured_product.title}</h3>
    //     <p>{featured_product.price}</p>
    //   </div>
    //   FeaturedProduct {featured_product.title} {featured_product.price}
    //   {featured_product.image}
    // </div>
  );
};

export default FeaturedProduct;
