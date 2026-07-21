import NavbarIcon from "./Navbaricon";
import NavbarProfile from "./NavbarProfile/NavbarProfile";
import useAuth from "../Hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import { NavLink } from "react-router";

const Navbar = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const links = (
    <>
      <li className="px-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Home
        </NavLink>
      </li>
      <li className="px-1">
        <NavLink
          to="/meals"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          All Cloth
        </NavLink>
      </li>

      <li className="px-1">
        <NavLink
          to="/Tree-shirts"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Tree shirt
        </NavLink>
      </li>
      <li className="px-1">
        <NavLink
          to="/pants"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Pants
        </NavLink>
      </li>
      <li className="px-1">
        <NavLink
          to="/Three-Piece"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Three Piece
        </NavLink>
      </li>
      <li className="px-1">
        <NavLink
          to="/Borkha"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Borkha
        </NavLink>
      </li>
      <li className="px-1">
        <NavLink
          to="/upcomingMeals"
          className={({ isActive }) =>
            isActive
              ? "btn btn-sm btn-info text-white"
              : "text-info hover:underline"
          }
        >
          Upcoming Clots
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="drawer-content pt-16 lg:pt-20">
      <input id="drawer-toggle" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content">
        {/* Navbar */}
        <div className="navbar fixed top-0 z-50 bg-base-100 shadow-sm">
          {/* Left Side */}
          <div className="navbar-start">
            <label
              htmlFor="drawer-toggle"
              className="btn btn-ghost p-0 lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>

            <NavbarIcon />
          </div>

          {/* Center */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>

          {/* Right Side */}
          <div className="navbar-end gap-3">
            {/* Theme Toggle */}
            <label className="swap swap-rotate cursor-pointer">
              <input
                type="checkbox"
                checked={theme === "dark"}
                onChange={toggleTheme}
              />

              {/* Sun Icon */}
              <svg
                className="swap-on h-7 w-7 fill-current text-warning"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64 17.66L4.22 19.07L2.81 17.66L4.22 16.24L5.64 17.66ZM11 22H13V19H11V22ZM19.78 19.07L18.36 17.66L19.78 16.24L21.19 17.66L19.78 19.07ZM22 11H19V13H22V11ZM17.66 5.64L19.07 4.22L17.66 2.81L16.24 4.22L17.66 5.64ZM13 2H11V5H13V2ZM4.22 7.76L2.81 6.34L4.22 4.93L5.64 6.34L4.22 7.76ZM2 11H5V13H2V11ZM12 6A6 6 0 1012 18A6 6 0 0012 6Z" />
              </svg>

              {/* Moon Icon */}
              <svg
                className="swap-off h-7 w-7 fill-current text-info"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64 13A9 9 0 1111 2.36A7 7 0 0021.64 13Z" />
              </svg>
            </label>

            <NavbarProfile />
          </div>
        </div>
      </div>

      {/* Drawer */}
      <div className="drawer-side">
        <label htmlFor="drawer-toggle" className="drawer-overlay"></label>

        <ul className="menu p-4 w-64 min-h-full bg-base-100 text-base-content space-y-2">
          <div className="mb-2">
            <NavbarIcon />
          </div>

          {links}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
