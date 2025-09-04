import { useState, useEffect } from "react";
import FeaturedProduct from "../FeaturedProduct/FeaturedProduct";

const FeaturedProducts = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/featuredProductsData.json");
        const data = await res.json();
        setFeaturedProducts(data);
      } catch (err) {
        console.error("Failed to load featured products", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="w-full bg-gray-100 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center space-y-2 pb-14">
          <h1 className="text-center text-2xl font-bold">Featured Products</h1>
          <p className="px-4 text-center text-gray-500 lg:px-0 lg:text-left">
            Discover our most popular audio products, carefully selected for
            their exceptional quality and performance.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-0">
          {featuredProducts.map((featured_product) => (
            <FeaturedProduct
              key={featured_product.id}
              featured_product={featured_product}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
