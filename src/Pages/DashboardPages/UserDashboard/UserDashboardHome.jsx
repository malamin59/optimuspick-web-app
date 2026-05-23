import { motion } from "framer-motion";
import { FaUserCircle, FaUtensils, FaCalendarAlt, FaCommentDots, FaMoneyCheckAlt } from "react-icons/fa";
import Marquee from "react-fast-marquee";
import useAuth from "../../../Hooks/useAuth";

const UserDashboardHome = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center m w-full px-4 overflow-hidden relative select-none">
      
      {/* Soft Decorative Ambient Glow in Background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-info/10 blur-[80px] rounded-full pointer-events-none" />

      {/* Profile Image with Modern Smooth Scaling Transition */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative"
      >
        {/* Soft pulsing halo ring */}
        <motion.div 
          animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 bg-info rounded-full blur-md"
        />

        <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-base-100 shadow-xl overflow-hidden bg-base-100 flex items-center justify-center">
          {user?.photoURL ? (
            <img 
              src={user.photoURL} 
              alt="Avatar" 
              className="w-full h-full object-cover" 
            />
          ) : (
            <FaUserCircle className="w-full h-full text-info/80 p-1" />
          )}
        </div>
      </motion.div>

      {/* Typography Elements */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-center mt-6 z-10"
      >
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight">
          Welcome back, <br />
          <span className="bg-gradient-to-r from-info to-blue-600 bg-clip-text text-transparent">
            {user?.displayName || "Explorer"}!
          </span>
        </h1>
        
        <p className="text-gray-400 mt-3 text-sm md:text-base max-w-sm mx-auto font-medium leading-relaxed">
          Your personal culinary hub. Monitor meals, updates, logs, and billing cycles instantly.
        </p>
      </motion.div>

      {/* Minimal Infinite Marquee Track */}
      <motion.div 
        className="w-full max-w-4xl mt-12 pt-6 border-t border-gray-100/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Marquee speed={40} gradient={true} gradientWidth={50} gradientColor="rgb(var(--b1))">
          <div className="flex gap-12 items-center text-gray-400 font-semibold tracking-wide text-sm md:text-base pr-12">
            <span className="flex items-center gap-2.5 hover:text-info transition-colors duration-200 cursor-default">
              <FaUtensils className="text-info/70" /> My Cloths
            </span>
            <span className="flex items-center gap-2.5 hover:text-info transition-colors duration-200 cursor-default">
              <FaCalendarAlt className="text-info/70" /> Upcoming Deliveries
            </span>
            <span className="flex items-center gap-2.5 hover:text-info transition-colors duration-200 cursor-default">
              <FaCommentDots className="text-info/70" /> Reviews Given
            </span>
            <span className="flex items-center gap-2.5 hover:text-info transition-colors duration-200 cursor-default">
              <FaMoneyCheckAlt className="text-info/70" /> Payment History
            </span>
          </div>
        </Marquee>
      </motion.div>

    </div>
  );
};

export default UserDashboardHome;