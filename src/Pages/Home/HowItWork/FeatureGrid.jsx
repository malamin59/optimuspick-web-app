import { motion } from "framer-motion";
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

const features = [
  {
    icon: <FaUserAlt className="text-3xl text-blue-500" />,
    title: "Easy Sign Up",
    desc: "Create your account in seconds and start shopping instantly.",
  },
  {
    icon: <FaTshirt className="text-3xl text-pink-500" />,
    title: "Trendy Collections",
    desc: "Explore the latest fashion styles updated every season.",
  },
  {
    icon: <FaShoppingBag className="text-3xl text-green-500" />,
    title: "Seamless Shopping",
    desc: "Add favorites and checkout in just a few clicks.",
  },
  {
    icon: <FaShippingFast className="text-3xl text-indigo-500" />,
    title: "Fast Delivery",
    desc: "Get your orders delivered quickly at your doorstep.",
  },
  {
    icon: <FaTags className="text-3xl text-yellow-500" />,
    title: "Exclusive Discounts",
    desc: "Enjoy seasonal sales and members-only offers.",
  },
  {
    icon: <FaUndo className="text-3xl text-red-500" />,
    title: "Easy Returns",
    desc: "Return products within 7 days hassle-free.",
  },
  {
    icon: <FaSmileBeam className="text-3xl text-emerald-500" />,
    title: "Happy Customers",
    desc: "Trusted by thousands of fashion lovers worldwide.",
  },
  {
    icon: <FaStar className="text-3xl text-orange-400" />,
    title: "Top Rated",
    desc: "Highly rated for quality and service.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeatureGrid = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {features.map((feature, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className="
            rounded-2xl p-6
            bg-white/70 backdrop-blur-xl
            border border-gray-100
            shadow-sm hover:shadow-xl
            transition-all duration-300
          "
        >
          <div className="mb-4">{feature.icon}</div>
          <h3 className="text-lg font-bold mb-2">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-500">
            {feature.desc}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default FeatureGrid;