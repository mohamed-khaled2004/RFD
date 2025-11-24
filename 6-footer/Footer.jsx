import React from "react";
import "./Footer.css";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaPinterestP, 
  FaVimeoV,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";
function Footer() {
  return (
<footer className="bg-[#111722] text-gray-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Logo + Text */}
        <div>
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="logo" className="w-12 h-12" />
            <div>
              <h2 className="text-2xl font-bold text-white">Medimall</h2>
              <p className="text-sm tracking-widest text-gray-400 -mt-1">ONLINE PHARMECY</p>
            </div>
          </div>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat nostrud.
          </p>

          <p className="mt-6 text-gray-400">Our Help Line:</p>
          <p className="text-3xl font-bold text-white">0020-98-000</p>

          <div className="mt-6">
            <p className="text-gray-400 mb-2">Follow Us On</p>
            <div className="flex space-x-4 text-gray-300 text-lg">
              <FaFacebookF className="cursor-pointer hover:text-white" />
              <FaTwitter className="cursor-pointer hover:text-white" />
              <FaLinkedinIn className="cursor-pointer hover:text-white" />
              <FaPinterestP className="cursor-pointer hover:text-white" />
              <FaVimeoV className="cursor-pointer hover:text-white" />
            </div>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold text-white">Company</h3>
          <div className="h-1 w-8 bg-yellow-500 mt-1"></div>

          <ul className="mt-6 space-y-4 text-gray-400">
            <li>Delivery</li>
            <li>About Us</li>
            <li>Secure Payment</li>
            <li>Contact Us</li>
            <li>Sitemap</li>
            <li>Stores</li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white">Customer Service</h3>
          <div className="h-1 w-8 bg-yellow-500 mt-1"></div>

          <ul className="mt-6 space-y-4 text-gray-400">
            <li>Legal Notice</li>
            <li>Prices Drop</li>
            <li>New Products</li>
            <li>Best Sales</li>
            <li>Login</li>
            <li>My Account</li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-semibold text-white">Contact Us</h3>
          <div className="h-1 w-8 bg-yellow-500 mt-1"></div>

          <ul className="mt-6 space-y-6 text-gray-400 text-sm">

            {/* Location */}
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center">
                <FaMapMarkerAlt />
              </div>
              <p>Gulshan Theme, Anytown, CA 95860 USA.</p>
            </li>

            {/* Phone */}
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center">
                <FaPhoneAlt />
              </div>
              <p>
                +778 1299 444 <br />
                +778 1299 440
              </p>
            </li>

            {/* Email */}
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center">
                <FaEnvelope />
              </div>
              <p>
                info@medimall.com <br />
                info@medimallcare.com
              </p>
            </li>

          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
