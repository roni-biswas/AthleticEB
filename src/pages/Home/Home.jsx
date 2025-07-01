import React from "react";
import Hero from "./Hero";
import FeaturedEvents from "./FeaturedEvents";
import PopularSports from "./PopularSports";
import Testimonials from "./Testimonials";
import Newsletter from "./Newsletter";

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedEvents />
      <PopularSports />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;
