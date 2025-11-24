import { useEffect } from "react";
import "./TopContact.css";
import img from "./contImg.png";
import AOS from "aos";
import "aos/dist/aos.css";

function TopContact() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, easing: "ease-out" });
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center" data-aos="fade-right">
          <img
            src={img}
            alt="map"
            className="w-full max-w-[500px] h-[450px] object-cover rounded-xl shadow-xl"
          />
        </div>

        <div className="space-y-6" data-aos="fade-left">
          <h2 className="text-4xl font-bold text-gray-900 border-b-4 border-b-blue-600 pb-3 text-center md:text-left" data-aos="fade-down">
            Contact Information
          </h2>
          <p className="text-gray-600 text-center md:text-left" data-aos="fade-up">
            Mestibulum libero nisi, porta vel, scelerisque eget, malesuada at neque.
          </p>

          <div className="space-y-4">
            <div data-aos="fade-up" data-aos-delay="100">
              <ContactCard
                city="New York City"
                address="One Chase Manhattan Plaza, New York, NY 10005, USA"
                email="info@example.com"
                phone="+1 246-345-0695"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="300">
              <ContactCard
                city="Los Angeles"
                address="123 Sunset Blvd, Los Angeles, CA 90028, USA"
                email="contact@example.com"
                phone="+1 555-987-6543"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ContactCard = ({ city, address, email, phone }) => (
  <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600 hover:shadow-lg transition">
    <h3 className="text-2xl font-semibold text-gray-800">{city}</h3>
    <p className="text-gray-500 mt-1">{address}</p>
    <p className="text-blue-600 font-medium mt-3">{email}</p>
    <p className="text-gray-700 font-semibold">{phone}</p>
  </div>
);

export default TopContact;
