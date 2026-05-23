import { FaCheckCircle, FaCrown } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router";

const cardThemes = {
  Silver: {
    gradient: "from-slate-800 via-slate-700 to-gray-900",
    border: "border-gray-400/30",
    icon: "text-gray-300",
    glow: "hover:shadow-gray-500/30",
  },

  Gold: {
    gradient: "from-yellow-700 via-amber-600 to-yellow-900",
    border: "border-yellow-300/30",
    icon: "text-yellow-200",
    glow: "hover:shadow-yellow-500/30",
  },

  Platinum: {
    gradient: "from-purple-800 via-fuchsia-700 to-indigo-900",
    border: "border-fuchsia-300/30",
    icon: "text-pink-200",
    glow: "hover:shadow-fuchsia-500/30",
  },
};

const BadgeCard = ({ badge }) => {
  const { name, price, benefits, _id } = badge;

  const theme = cardThemes[name] || cardThemes.Silver;

  return (
    <motion.div
      whileHover={{
        scale: 1.04,
        y: -6,
      }}
      transition={{ duration: 0.3 }}
      className={`
        relative overflow-hidden rounded-3xl
        border ${theme.border}
        bg-gradient-to-br ${theme.gradient}
        p-6 md:p-7
        text-white
        shadow-2xl ${theme.glow}
        backdrop-blur-lg
        transition-all duration-300
      `}
    >
      {/* Decorative Blur */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FaCrown className={`text-3xl ${theme.icon}`} />

            <h2 className="text-2xl font-extrabold tracking-wide">
              {name}
            </h2>
          </div>

          <p className="text-sm text-white/70">
            Unlock premium membership benefits
          </p>
        </div>

        <div className="text-right">
          <h3 className="text-3xl font-black">৳{price}</h3>
          <p className="text-xs text-white/70">One Time</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mb-5"></div>

      {/* Benefits */}
      <div className="space-y-3 relative z-10">
        {benefits?.map((benefit, idx) => (
          <div
            key={idx}
            className="
              flex items-center gap-3
              bg-white/10
              border border-white/10
              rounded-xl
              px-4 py-3
              backdrop-blur-md
            "
          >
            <FaCheckCircle className="text-green-300 shrink-0" />

            <span className="text-sm font-medium text-white/90">
              {benefit}
            </span>
          </div>
        ))}
      </div>

      {/* Button */}
      <Link to={`/checkoutPage/${_id}`}>
        <button
          className="
            mt-7 w-full py-3 rounded-2xl
            bg-white text-black
            font-bold tracking-wide
            hover:bg-black hover:text-white
            transition-all duration-300
          "
        >
          Upgrade to {name}
        </button>
      </Link>
    </motion.div>
  );
};

export default BadgeCard;