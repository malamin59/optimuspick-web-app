import Marquee from "react-fast-marquee";
import {
  FaUserAlt,
  FaTshirt,
  FaShoppingBag,
  FaTags,
  FaShippingFast,
  FaUndo,
  FaSmileBeam,
  FaStar,
} from "react-icons/fa";

const FeatureMarquee = () => {
  return (
    <Marquee speed={40} gradient={false} className="mb-4">
      <div className="flex gap-16 text-gray-400 text-3xl">
        <FaUserAlt />
        <FaTshirt />
        <FaShoppingBag />
        <FaTags />
        <FaShippingFast />
        <FaUndo />
        <FaSmileBeam />
        <FaStar />
      </div>
    </Marquee>
  );
};

export default FeatureMarquee;