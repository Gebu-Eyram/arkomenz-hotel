import { Quote } from "lucide-react";
import React from "react";

const Testimonial = () => {
  return (
    <section
      id="testimonials"
      className="mx-auto w-full max-w-4xl scroll-mt-32 px-4 py-16 font-sans sm:scroll-mt-40"
    >
      <Quote
        className="mx-auto mb-6 h-12 w-12 text-emerald-600"
        strokeWidth={1.5}
      />
      <div className="text-3xl text-gray-800 lg:text-4xl text-center">
        I liked my short stay at Arkomenz. Staff are friendly and are readily
        available. I{" "}
        <span className="font-semibold text-emerald-600">
          recommend for everyone
        </span>{" "}
        who has programs in or around KNUST campus
      </div>
      <div className="text-lg text-center mt-8">Kelvin Ofori</div>
    </section>
  );
};

export default Testimonial;
