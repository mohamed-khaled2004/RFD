import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "../../Manager/1-headerSection/Navbar";
import Footer from "../../Manager/6-footer/Footer";
import mg1 from "./icon1.png";
import mg2 from "./icon2.png";
import mg3 from "./icon3.png";
import mg4 from "./icon4.png";
import AB1 from "./about1.jpg";
import AB from "./about2.jpg";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      easing: "ease-out",
      offset: 100,
    });
  }, []);

  return (
    <div className="bg-white overflow-hidden">
      <Navbar />

      <div className="min-h-screen w-full flex flex-col lg:flex-row justify-between items-center">
        {/* left image */}
        <div
          className="relative w-full lg:w-1/2 flex justify-center items-center p-5 lg:p-0"
          data-aos="fade-right"
        >
          <img
            className="w-full h-80 sm:h-96 lg:h-screen object-cover rounded-3xl lg:rounded-r-3xl"
            src={AB1}
            alt=""
          />
          <img
            className="absolute hidden sm:block"
            style={{
              zIndex: "3",
              width: "200px",
              border: "8px solid white",
              borderRadius: "30px",
              bottom: "45px",
              left: "50px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            }}
            src={AB}
            alt=""
            data-aos="fade-down"
          />
        </div>

        {/* right content */}
        <div
          className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center gap-6 text-center lg:text-left"
          data-aos="fade-left"
        >
          {/* title */}
          <div data-aos="fade-up">
            <h4 className="text-gray-500 font-medium text-sm sm:text-base">
              What We Are Doing For Our Business
            </h4>
            <h2 className="font-bold leading-snug text-xl sm:text-2xl lg:text-3xl">
              Medshop Create Unique High-quality Product From The Finest
              Development Since 2001.
            </h2>
          </div>

          {/* icons */}
          <div
            className="w-full flex flex-col sm:flex-row justify-between items-center sm:items-start"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="w-full sm:w-1/2 flex flex-col items-center sm:items-start p-5 hover:scale-105 transition-transform duration-300">
              <img className="w-12 sm:w-16" src={mg1} alt="" />
              <p className="text-gray-500 text-sm mt-2">Professionals</p>
              <h3 className="font-bold text-lg sm:text-2xl">Doctors</h3>
            </div>

            <div className="w-full sm:w-1/2 flex flex-col items-center sm:items-start p-5 hover:scale-105 transition-transform duration-300">
              <img className="w-12 sm:w-16" src={mg2} alt="" />
              <p className="text-gray-500 text-sm mt-2">Using Modern</p>
              <h3 className="font-bold text-lg sm:text-2xl">Equipments</h3>
            </div>
          </div>

          {/* description */}
          <div data-aos="fade-up" data-aos-delay="400">
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste
              veritatis reiciendis omnis neque ipsum expedita cum, pariatur
              deleniti praesentium dolorum. Error minima eligendi optio
              molestias culpa. Quod accusamus a amet.
            </p>
          </div>

          {/* button */}
          <div data-aos="fade-up" data-aos-delay="600" className="mt-4">
            <button className="fill-effect flex items-center justify-center sm:justify-start mx-auto lg:mx-0 space-x-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md transition duration-300 ease-in-out transform hover:scale-105">
              <span className="tracking-widest text-xs sm:text-sm relative z-20">
                CONTACT WITH US
              </span>
              <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-white rounded-full ml-2 relative z-20">
                <svg
                  className="w-4 h-4 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#f8f8f8] py-16 px-5">
        {/* Text Section */}
        <div className="text-center max-w-4xl mx-auto mb-16" data-aos="fade-up">
          <h3 className="text-gray-500 font-medium text-sm sm:text-base">
            How We Over Come
          </h3>

          <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl mt-2">
            Medishop Company History
          </h2>

          <p className="text-gray-600 mt-4 leading-relaxed text-sm sm:text-base">
            when an unknown printer took a galley of type and scrambled it to
            make a type specimen book. It has survived not only five centuries,
            but also the leap into electronic typesetting, remaining essentially
            unchanged. It was popularised in the 1960s with the release of
            Letraset sheets containing Lorem Ipsum passages, and more recently
            with desktop publishing software like Aldus PageMaker including
            versions of Lorem Ipsum.
          </p>
        </div>

        {/* Cards Section */}
        <div className="flex flex-col lg:flex-row justify-center gap-12 max-w-7xl mx-auto">
          {[mg3, mg4].map((img, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl flex items-start gap-8 p-10 w-full lg:w-[48%] min-h-[210px]"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="min-w-[110px] min-h-[110px] bg-orange-50 rounded-full flex items-center justify-center">
                <img src={img} alt="" className="w-16" />
              </div>

              <div>
                <h3 className="font-bold text-2xl mb-3">Online pharmacy</h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  Suspendisse potenti. Vestibulum facilisis purus nec pulvinar
                  aculi ligulam congue unea vitae euiod ligula urna in dolor
                  pretium.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

   <div className="w-full bg-[#064acb] py-16 px-5 flex flex-col lg:flex-row lg:justify-around lg:items-center gap-8">

  {/* Text Section */}
  <div className="text-amber-50 text-center lg:text-left max-w-xl">
    <h1 style={{ fontWeight: "400" }} className="text-2xl sm:text-3xl lg:text-4xl mt-2">
      Medishop Pharmecy available as in chain stores.
    </h1>

    <p className="mt-3 text-sm sm:text-base">
      Phasellus accumsan cursus velit. Sed aliquam ultrices mauris.
    </p>
  </div>

  {/* Button */}
  <div className="flex justify-center lg:justify-start">
   <button className="flex items-center justify-center px-8 py-3 bg-white text-black font-semibold 
rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl 
text-sm sm:text-base tracking-widest">
  SEE ALL COLLECTION
</button>

  </div>

</div>

      <Footer />
    </div>
  );
}

export default About;
