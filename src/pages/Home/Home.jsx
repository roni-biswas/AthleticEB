import React from "react";
import Hero from "./Hero";
import FeaturedEvents from "./FeaturedEvents";
import PopularSports from "./PopularSports";
import Testimonials from "./Testimonials";

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedEvents />
      <PopularSports />
      <Testimonials />
    </div>
  );
};

export default Home;
