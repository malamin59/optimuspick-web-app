import FeatureMarquee from "./FeatureMarquee";
import FeatureGrid from "./FeatureGrid";
import { motion } from "framer-motion";

const HowItWorks = () => {
  return (
    <div className="lg:py-14 py-8 ">
      <div className="max-w-7xl mx-auto px-4">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black text-center mb-4"
        >
          How Shopping Works
        </motion.h2>

        <p className="text-center text-gray-500 max-w-2xl mx-auto mb-6">
          Simple steps to explore, shop, and enjoy fashion delivery.
        </p>

        {/* Section 1 */}
        <FeatureMarquee />

        {/* Section 2 */}
        <FeatureGrid />
      </div>
    </div>
  );
};

export default HowItWorks;