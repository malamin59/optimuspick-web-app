import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
export default function FooterDetailPage() {
  return (
    <div>
      {" "}
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-3">CampusBite</h2>

          <p className="text-base-content/70 leading-7">
            Your trusted online clothing shopping platform. Discover premium
            fashion collections, shop with confidence, and enjoy a seamless
            shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-3">Quick Links</h2>

          <ul className="space-y-2 text-base-content/70">
            <li>
              <a className="link link-hover">Home</a>
            </li>

            <li>
              <a className="link link-hover">All Clothes</a>
            </li>

            <li>
              <a className="link link-hover">Reviews</a>
            </li>

            <li>
              <a className="link link-hover">Dashboard</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-bold mb-3">Contact Us</h2>

          <p className="flex items-center gap-2 text-base-content/70">
            <FaLocationDot className="text-primary" />
            Bangladesh
          </p>

          <p className="flex items-center gap-2 mt-2 text-base-content/70">
            <FaEnvelope className="text-primary" />
            support@campusbite.com
          </p>

          <div className="mt-5 flex gap-4 text-2xl">
            <a
              href="#"
              className="hover:text-blue-500 transition-colors duration-300"
            >
              <FaFacebook />
            </a>

            <a
              href="#"
              className="hover:text-sky-500 transition-colors duration-300"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="hover:text-pink-500 transition-colors duration-300"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-base-300 py-5 text-center text-sm text-base-content/60">
        © {new Date().getFullYear()} CampusBite. All Rights Reserved.
      </div>
    </div>
  );
}
