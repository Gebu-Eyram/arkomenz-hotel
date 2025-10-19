import Facilities from "@/components/facilities";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Rooms from "@/components/rooms";
import Testimonial from "@/components/testimonial";
import React from "react";

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Facilities />
      <Rooms />
      <Testimonial />
      <Footer />
    </div>
  );
};

export default Home;
