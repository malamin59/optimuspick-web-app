import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Typewriter from "typewriter-effect";
import { FiSearch } from "react-icons/fi";
import SlidesLayout from "./slidesLayout";
import { slides } from "./Slider";
import { settings } from "./setting";

export default function SliderPage() {
  return (
    <div className="overflow-hidden rounded-2xl">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <SlidesLayout key={index} slide={slide} />
        ))}
      </Slider>
    </div>
  );
}
