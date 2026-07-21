import Footer from "../Shard/Footer";
import { Outlet } from "react-router";
import Navbar from "../Shard/Navbar";

const MainLaOut = () => {
  return (
    <div className="overflow-x-hidden bg-base-100 text-base-content min-h-screen transition-colors duration-300">
      <Navbar />

      <div className="min-h-[calc(100vh-68px)]">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default MainLaOut;