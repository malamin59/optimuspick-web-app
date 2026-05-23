import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Typewriter from "typewriter-effect";
import { FiSearch } from "react-icons/fi";

export default function SlidesLayout({ slide }) {
  const handleClick = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <div className="relative h-[350px] md:h-[500px] w-full overflow-hidden">
        {/* Background Image */}
        <img
          src={slide.image}
          alt={slide.badge}
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-10">
          {/* Badge */}
          <span className="mb-4 px-4 py-1 text-xs md:text-sm tracking-widest bg-info text-white rounded-full shadow-lg">
            {slide.badge}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-6xl font-extrabold text-white leading-tight max-w-4xl mb-5">
            <Typewriter
              options={{
                strings: slide.texts,
                autoStart: true,
                loop: true,
                delay: 60,
                deleteSpeed: 40,
              }}
            />
          </h1>

          {/* Subtitle */}
          <p className="text-gray-200 text-sm md:text-lg max-w-2xl mb-8">
            {slide.sub}
          </p>

          {/* Search Bar */}
          <form className="flex items-center w-full max-w-xl relative">
            <FiSearch className="absolute left-4 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search clothes, brands, categories..."
              className="w-full py-3 pl-12 pr-4 rounded-l-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-gray-300 focus:outline-none"
            />

            <button
              onClick={handleClick}
              type="submit"
              className="px-6 md:px-8 py-3 rounded-r-full bg-info text-white font-semibold hover:scale-105 transition duration-300"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
