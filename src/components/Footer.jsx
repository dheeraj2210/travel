import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-2xl text-white mb-4">
              <FaMapMarkerAlt className="text-blue-500" />
              <span>WanderWheels</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Creating unforgettable road journeys since 2010. <br />
              Your adventure, our drive.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/destinations"
                  className="hover:text-blue-400 transition-colors"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="hover:text-blue-400 transition-colors"
                >
                  Travel Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Hill Station Tours</li>
              <li>Beach Getaways</li>
              <li>Desert Safaris</li>
              <li>City Tours</li>
              <li>Custom Packages</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FaPhoneAlt className="text-blue-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-blue-400" />
                <span>hello@wanderwheels.com</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-5">
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-blue-500 transition-colors"
              >
                <FaFacebookF className="text-white text-lg" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-blue-500 transition-colors"
              >
                <FaInstagram className="text-white text-lg" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-blue-500 transition-colors"
              >
                <FaTwitter className="text-white text-lg" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} WanderWheels. All rights reserved.{" "}
            <span className="text-blue-400">Crafted with ❤️ for adventurers.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
