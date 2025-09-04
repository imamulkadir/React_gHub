import React from "react";
import Hero from "../Hero/Hero";
import DeliveryInfo from "../DeliveryInfo/DeliveryInfo";
import FeaturedProducts from "../FeaturedProducts/FeaturedProducts";

const Home = () => {
  return (
    <div>
      <Hero />
      <DeliveryInfo />
      <FeaturedProducts />
    </div>
  );
};

export default Home;
